import type { CompileErrorItem, ExecutionResponse, TestCaseDef, TestCaseResult } from '../src/types.ts';

interface Token {
  type:
    | 'IDENT'
    | 'NUMBER'
    | 'STRING'
    | 'CHAR'
    | 'SYM'
    | 'EOF';
  value: string;
  line: number;
  column: number;
}

const RESTRICTED_APIS = [
  /\bjava\.io\b/,
  /\bjava\.nio\b/,
  /\bjava\.net\b/,
  /\bProcessBuilder\b/,
  /\bRuntime\.getRuntime\b/,
  /\bSystem\.exit\b/,
  /\bSocket\b/,
  /\bFileInputStream\b/,
  /\bFileOutputStream\b/,
  /\bFileWriter\b/,
  /\bFileReader\b/,
  /\bURLConnection\b/,
  /\bHttpClient\b/,
];

const KEYWORDS = new Set([
  'public', 'private', 'protected', 'static', 'final', 'class', 'extends', 'implements',
  'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
  'continue', 'new', 'try', 'catch', 'finally', 'throw', 'throws', 'import', 'package',
  'true', 'false', 'null', 'this', 'super', 'void', 'instanceof',
]);

class JavaCompileError extends Error {
  line: number;
  column: number;
  constructor(message: string, line: number, column: number) {
    super(message);
    this.line = line;
    this.column = column;
  }
}

class JavaRuntimeError extends Error {
  constructor(message: string) {
    super(message);
  }
}

class ReturnSignal {
  value: unknown;
  constructor(value: unknown) {
    this.value = value;
  }
}
class BreakSignal {}
class ContinueSignal {}

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  let col = 1;

  const advance = (n = 1) => {
    for (let k = 0; k < n; k++) {
      if (source[i] === '\n') {
        line++;
        col = 1;
      } else {
        col++;
      }
      i++;
    }
  };

  while (i < source.length) {
    const ch = source[i];
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      advance();
      continue;
    }
    if (ch === '/' && source[i + 1] === '/') {
      while (i < source.length && source[i] !== '\n') advance();
      continue;
    }
    if (ch === '/' && source[i + 1] === '*') {
      const startLine = line;
      const startCol = col;
      advance(2);
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) {
        advance();
      }
      if (i >= source.length) {
        throw new JavaCompileError('unclosed comment', startLine, startCol);
      }
      advance(2);
      continue;
    }
    if (ch === '"') {
      const startLine = line;
      const startCol = col;
      advance();
      let str = '';
      while (i < source.length && source[i] !== '"') {
        if (source[i] === '\n') {
          throw new JavaCompileError('unclosed string literal', startLine, startCol);
        }
        if (source[i] === '\\') {
          advance();
          const esc = source[i];
          if (esc === 'n') str += '\n';
          else if (esc === 't') str += '\t';
          else if (esc === 'r') str += '\r';
          else if (esc === '\\') str += '\\';
          else if (esc === '"') str += '"';
          else if (esc === "'") str += "'";
          else str += esc ?? '';
          advance();
        } else {
          str += source[i];
          advance();
        }
      }
      if (i >= source.length) {
        throw new JavaCompileError('unclosed string literal', startLine, startCol);
      }
      advance();
      tokens.push({ type: 'STRING', value: str, line: startLine, column: startCol });
      continue;
    }
    if (ch === "'") {
      const startLine = line;
      const startCol = col;
      advance();
      let charVal = '';
      if (source[i] === '\\') {
        advance();
        const esc = source[i];
        if (esc === 'n') charVal = '\n';
        else if (esc === 't') charVal = '\t';
        else if (esc === '\\') charVal = '\\';
        else if (esc === "'") charVal = "'";
        else charVal = esc ?? '';
        advance();
      } else if (i < source.length && source[i] !== "'") {
        charVal = source[i];
        advance();
      }
      if (source[i] !== "'") {
        throw new JavaCompileError('unclosed character literal', startLine, startCol);
      }
      advance();
      tokens.push({ type: 'CHAR', value: charVal, line: startLine, column: startCol });
      continue;
    }
    if (/[0-9]/.test(ch)) {
      const startLine = line;
      const startCol = col;
      let num = '';
      while (i < source.length && /[0-9._]/.test(source[i])) {
        if (source[i] !== '_') num += source[i];
        advance();
      }
      if (source[i] === 'L' || source[i] === 'l' || source[i] === 'f' || source[i] === 'd') {
        advance();
      }
      tokens.push({ type: 'NUMBER', value: num, line: startLine, column: startCol });
      continue;
    }
    if (/[a-zA-Z_$]/.test(ch)) {
      const startLine = line;
      const startCol = col;
      let ident = '';
      while (i < source.length && /[a-zA-Z0-9_$]/.test(source[i])) {
        ident += source[i];
        advance();
      }
      tokens.push({ type: 'IDENT', value: ident, line: startLine, column: startCol });
      continue;
    }
    // Annotations like @Override
    if (ch === '@') {
      const startLine = line;
      const startCol = col;
      advance();
      while (i < source.length && /[a-zA-Z0-9_]/.test(source[i])) advance();
      tokens.push({ type: 'SYM', value: '@ANNOTATION', line: startLine, column: startCol });
      continue;
    }
    const two = source.slice(i, i + 2);
    if (['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '^=', '&=', '|=', '->'].includes(two)) {
      tokens.push({ type: 'SYM', value: two, line, column: col });
      advance(2);
      continue;
    }
    if ('{}()[];,.:?+-*/%<>=!~&|^'.includes(ch)) {
      tokens.push({ type: 'SYM', value: ch, line, column: col });
      advance();
      continue;
    }
    throw new JavaCompileError(`illegal character: '${ch}'`, line, col);
  }
  tokens.push({ type: 'EOF', value: '', line, column: col });
  return tokens;
}

// AST Node types
type TypeRef = { name: string; isArray: boolean; genericArgs?: string[] };

type ParamDef = { type: TypeRef; name: string };

type MethodDef = {
  name: string;
  isStatic: boolean;
  isConstructor: boolean;
  returnType: TypeRef;
  params: ParamDef[];
  body: Stmt[];
  line: number;
};

type FieldDef = {
  name: string;
  type: TypeRef;
  isStatic: boolean;
  init: Expr | null;
  line: number;
};

type ClassDef = {
  name: string;
  superClass: string | null;
  fields: FieldDef[];
  methods: MethodDef[];
  constructors: MethodDef[];
};

type Stmt =
  | { kind: 'BLOCK'; stmts: Stmt[]; line: number }
  | {
      kind: 'VAR_DECL';
      varType: TypeRef;
      name: string;
      init: Expr | null;
      extraDecls?: { name: string; init: Expr | null }[];
      line: number;
    }
  | { kind: 'EXPR_STMT'; expr: Expr; line: number }
  | { kind: 'RETURN'; expr: Expr | null; line: number }
  | { kind: 'IF'; cond: Expr; thenBranch: Stmt; elseBranch: Stmt | null; line: number }
  | { kind: 'WHILE'; cond: Expr; body: Stmt; line: number }
  | { kind: 'DO_WHILE'; body: Stmt; cond: Expr; line: number }
  | { kind: 'FOR'; init: Stmt | null; cond: Expr | null; update: Expr | null; body: Stmt; line: number }
  | { kind: 'FOR_EACH'; varType: TypeRef; varName: string; iterable: Expr; body: Stmt; line: number }
  | { kind: 'SWITCH'; expr: Expr; cases: { value: Expr | null; stmts: Stmt[] }[]; line: number }
  | { kind: 'BREAK'; line: number }
  | { kind: 'CONTINUE'; line: number }
  | { kind: 'TRY_CATCH'; tryBlock: Stmt; catchVar: string; catchBlock: Stmt; finallyBlock: Stmt | null; line: number }
  | { kind: 'THROW'; expr: Expr; line: number }
  | { kind: 'EMPTY'; line: number };

type Expr =
  | { kind: 'LITERAL'; value: unknown; literalType: 'int' | 'double' | 'boolean' | 'char' | 'String' | 'null'; line: number }
  | { kind: 'IDENT'; name: string; line: number }
  | { kind: 'THIS'; line: number }
  | { kind: 'SUPER'; line: number }
  | { kind: 'ASSIGN'; target: Expr; op: string; value: Expr; line: number }
  | { kind: 'TERNARY'; cond: Expr; thenExpr: Expr; elseExpr: Expr; line: number }
  | { kind: 'BINARY'; op: string; left: Expr; right: Expr; line: number }
  | { kind: 'UNARY'; op: string; expr: Expr; prefix: boolean; line: number }
  | { kind: 'CAST'; targetType: TypeRef; expr: Expr; line: number }
  | { kind: 'CALL'; callee: Expr; args: Expr[]; line: number }
  | { kind: 'MEMBER'; obj: Expr; prop: string; line: number }
  | { kind: 'INDEX'; obj: Expr; index: Expr; line: number }
  | { kind: 'NEW_OBJ'; className: string; args: Expr[]; line: number }
  | { kind: 'NEW_ARRAY'; elemType: string; sizeExpr: Expr | null; initElements: Expr[] | null; line: number }
  | { kind: 'ARRAY_INIT'; elements: Expr[]; line: number };

class Parser {
  private tokens: Token[];
  private pos = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens.filter((t) => !(t.type === 'SYM' && t.value === '@ANNOTATION'));
  }

  private peek(offset = 0): Token {
    return this.tokens[this.pos + offset] ?? this.tokens[this.tokens.length - 1];
  }

  private next(): Token {
    const t = this.peek();
    if (t.type !== 'EOF') this.pos++;
    return t;
  }

  private matchSym(val: string): boolean {
    const t = this.peek();
    if (t.type === 'SYM' && t.value === val) {
      this.pos++;
      return true;
    }
    return false;
  }

  private matchIdent(val: string): boolean {
    const t = this.peek();
    if (t.type === 'IDENT' && t.value === val) {
      this.pos++;
      return true;
    }
    return false;
  }

  private expectSym(val: string, msg?: string): Token {
    const t = this.peek();
    if (t.type === 'SYM' && t.value === val) {
      this.pos++;
      return t;
    }
    const prev = this.tokens[Math.max(0, this.pos - 1)];
    const errLine = val === ';' && prev ? prev.line : t.line;
    const errCol = val === ';' && prev ? prev.column + prev.value.length : t.column;
    throw new JavaCompileError(msg ?? `'${val}' expected`, errLine, errCol);
  }

  private expectIdent(msg?: string): Token {
    const t = this.peek();
    if (t.type === 'IDENT' && !KEYWORDS.has(t.value)) {
      this.pos++;
      return t;
    }
    throw new JavaCompileError(msg ?? `identifier expected, found '${t.value}'`, t.line, t.column);
  }

  parseProgram(): { classes: ClassDef[] } {
    const classes: ClassDef[] = [];
    while (this.peek().type !== 'EOF') {
      if (this.matchIdent('package') || this.matchIdent('import')) {
        while (this.peek().type !== 'EOF' && !(this.peek().type === 'SYM' && this.peek().value === ';')) {
          this.next();
        }
        this.expectSym(';', "';' expected");
        continue;
      }
      classes.push(this.parseClass());
    }
    if (classes.length === 0) {
      throw new JavaCompileError('no class declaration found', 1, 1);
    }
    return { classes };
  }

  private parseModifiers(): { isStatic: boolean } {
    let isStatic = false;
    while (
      this.peek().type === 'IDENT' &&
      ['public', 'private', 'protected', 'static', 'final', 'abstract'].includes(this.peek().value)
    ) {
      const m = this.next().value;
      if (m === 'static') isStatic = true;
    }
    return { isStatic };
  }

  private parseType(): TypeRef {
    const t = this.peek();
    if (t.type !== 'IDENT') {
      throw new JavaCompileError(`type expected, found '${t.value}'`, t.line, t.column);
    }
    let name = this.next().value;
    while (this.matchSym('.')) {
      name += '.' + this.next().value;
    }
    const genericArgs: string[] = [];
    if (this.matchSym('<')) {
      let depth = 1;
      let cur = '';
      while (this.peek().type !== 'EOF' && depth > 0) {
        const tok = this.next();
        if (tok.type === 'SYM' && tok.value === '<') depth++;
        else if (tok.type === 'SYM' && tok.value === '>') {
          depth--;
          if (depth === 0) {
            if (cur.trim()) genericArgs.push(cur.trim());
            break;
          }
        } else if (tok.type === 'SYM' && tok.value === ',' && depth === 1) {
          if (cur.trim()) genericArgs.push(cur.trim());
          cur = '';
        } else {
          cur += tok.value;
        }
      }
    }
    let isArray = false;
    while (this.matchSym('[')) {
      this.expectSym(']');
      isArray = true;
    }
    return { name, isArray, genericArgs };
  }

  private isTypeStart(): boolean {
    const t = this.peek();
    if (t.type !== 'IDENT') return false;
    if (KEYWORDS.has(t.value)) return false;
    // Heuristic lookahead for variable declaration: Type Ident (=|;|,|\[|:) or Type<...> Ident
    let offset = 1;
    while (this.peek(offset).type === 'SYM' && this.peek(offset).value === '.') {
      offset += 2;
    }
    if (this.peek(offset).type === 'SYM' && this.peek(offset).value === '<') {
      let depth = 1;
      offset++;
      while (this.peek(offset).type !== 'EOF' && depth > 0) {
        const v = this.peek(offset).value;
        if (v === '<') depth++;
        else if (v === '>') depth--;
        offset++;
      }
    }
    while (this.peek(offset).type === 'SYM' && this.peek(offset).value === '[' && this.peek(offset + 1).value === ']') {
      offset += 2;
    }
    const after = this.peek(offset);
    return after.type === 'IDENT' && !KEYWORDS.has(after.value);
  }

  private parseClass(): ClassDef {
    this.parseModifiers();
    if (!this.matchIdent('class')) {
      const t = this.peek();
      throw new JavaCompileError(`'class' expected, found '${t.value}'`, t.line, t.column);
    }
    const nameTok = this.expectIdent('class name expected');
    let superClass: string | null = null;
    if (this.matchIdent('extends')) {
      superClass = this.expectIdent('superclass name expected').value;
    }
    if (this.matchIdent('implements')) {
      this.expectIdent();
      while (this.matchSym(',')) this.expectIdent();
    }
    this.expectSym('{');
    const fields: FieldDef[] = [];
    const methods: MethodDef[] = [];
    const constructors: MethodDef[] = [];

    while (this.peek().type !== 'EOF' && !(this.peek().type === 'SYM' && this.peek().value === '}')) {
      const { isStatic } = this.parseModifiers();
      const memberStart = this.peek();
      // Constructor check: ClassName(...)
      if (
        memberStart.type === 'IDENT' &&
        memberStart.value === nameTok.value &&
        this.peek(1).type === 'SYM' &&
        this.peek(1).value === '('
      ) {
        this.next(); // consume class name
        const params = this.parseParams();
        if (this.matchIdent('throws')) {
          this.expectIdent();
          while (this.matchSym(',')) this.expectIdent();
        }
        const body = this.parseBlock();
        constructors.push({
          name: nameTok.value,
          isStatic: false,
          isConstructor: true,
          returnType: { name: 'void', isArray: false },
          params,
          body,
          line: memberStart.line,
        });
        continue;
      }

      const memberType = this.parseType();
      const memberName = this.expectIdent('method or field name expected');
      if (this.peek().type === 'SYM' && this.peek().value === '(') {
        const params = this.parseParams();
        if (this.matchIdent('throws')) {
          this.expectIdent();
          while (this.matchSym(',')) this.expectIdent();
        }
        const body = this.parseBlock();
        methods.push({
          name: memberName.value,
          isStatic,
          isConstructor: false,
          returnType: memberType,
          params,
          body,
          line: memberName.line,
        });
      } else {
        let init: Expr | null = null;
        if (this.matchSym('=')) {
          init = this.parseExpr();
        }
        this.expectSym(';', "';' expected");
        fields.push({
          name: memberName.value,
          type: memberType,
          isStatic,
          init,
          line: memberName.line,
        });
      }
    }
    this.expectSym('}', "'}' expected");
    return { name: nameTok.value, superClass, fields, methods, constructors };
  }

  private parseParams(): ParamDef[] {
    this.expectSym('(');
    const params: ParamDef[] = [];
    if (!(this.peek().type === 'SYM' && this.peek().value === ')')) {
      do {
        if (this.matchIdent('final')) {
          // ignore final modifier on param
        }
        const type = this.parseType();
        if (this.matchSym('.')) {
          // varargs ...
          this.matchSym('.');
          this.matchSym('.');
          type.isArray = true;
        }
        const name = this.expectIdent('parameter name expected').value;
        if (this.matchSym('[')) {
          this.expectSym(']');
          type.isArray = true;
        }
        params.push({ type, name });
      } while (this.matchSym(','));
    }
    this.expectSym(')');
    return params;
  }

  private parseBlock(): Stmt[] {
    this.expectSym('{');
    const stmts: Stmt[] = [];
    while (this.peek().type !== 'EOF' && !(this.peek().type === 'SYM' && this.peek().value === '}')) {
      stmts.push(this.parseStmt());
    }
    this.expectSym('}', "'}' expected");
    return stmts;
  }

  private parseStmt(): Stmt {
    const t = this.peek();
    if (t.type === 'SYM' && t.value === '{') {
      return { kind: 'BLOCK', stmts: this.parseBlock(), line: t.line };
    }
    if (this.matchSym(';')) {
      return { kind: 'EMPTY', line: t.line };
    }
    if (this.matchIdent('return')) {
      let expr: Expr | null = null;
      if (!(this.peek().type === 'SYM' && this.peek().value === ';')) {
        expr = this.parseExpr();
      }
      this.expectSym(';', "';' expected");
      return { kind: 'RETURN', expr, line: t.line };
    }
    if (this.matchIdent('break')) {
      this.expectSym(';', "';' expected");
      return { kind: 'BREAK', line: t.line };
    }
    if (this.matchIdent('continue')) {
      this.expectSym(';', "';' expected");
      return { kind: 'CONTINUE', line: t.line };
    }
    if (this.matchIdent('throw')) {
      const expr = this.parseExpr();
      this.expectSym(';', "';' expected");
      return { kind: 'THROW', expr, line: t.line };
    }
    if (this.matchIdent('if')) {
      this.expectSym('(');
      const cond = this.parseExpr();
      this.expectSym(')');
      const thenBranch = this.parseStmt();
      let elseBranch: Stmt | null = null;
      if (this.matchIdent('else')) {
        elseBranch = this.parseStmt();
      }
      return { kind: 'IF', cond, thenBranch, elseBranch, line: t.line };
    }
    if (this.matchIdent('while')) {
      this.expectSym('(');
      const cond = this.parseExpr();
      this.expectSym(')');
      const body = this.parseStmt();
      return { kind: 'WHILE', cond, body, line: t.line };
    }
    if (this.matchIdent('do')) {
      const body = this.parseStmt();
      if (!this.matchIdent('while')) {
        throw new JavaCompileError("'while' expected", this.peek().line, this.peek().column);
      }
      this.expectSym('(');
      const cond = this.parseExpr();
      this.expectSym(')');
      this.expectSym(';', "';' expected");
      return { kind: 'DO_WHILE', body, cond, line: t.line };
    }
    if (this.matchIdent('for')) {
      this.expectSym('(');
      // Check enhanced for: for (Type var : iterable)
      if (this.isTypeStart()) {
        const savedPos = this.pos;
        const varType = this.parseType();
        const varName = this.expectIdent().value;
        if (this.matchSym(':')) {
          const iterable = this.parseExpr();
          this.expectSym(')');
          const body = this.parseStmt();
          return { kind: 'FOR_EACH', varType, varName, iterable, body, line: t.line };
        }
        this.pos = savedPos;
      }
      let init: Stmt | null = null;
      if (!(this.peek().type === 'SYM' && this.peek().value === ';')) {
        if (this.isTypeStart()) {
          init = this.parseVarDecl(false);
        } else {
          init = { kind: 'EXPR_STMT', expr: this.parseExpr(), line: this.peek().line };
        }
      }
      this.expectSym(';', "';' expected");
      let cond: Expr | null = null;
      if (!(this.peek().type === 'SYM' && this.peek().value === ';')) {
        cond = this.parseExpr();
      }
      this.expectSym(';', "';' expected");
      let update: Expr | null = null;
      if (!(this.peek().type === 'SYM' && this.peek().value === ')')) {
        update = this.parseExpr();
      }
      this.expectSym(')');
      const body = this.parseStmt();
      return { kind: 'FOR', init, cond, update, body, line: t.line };
    }
    if (this.matchIdent('switch')) {
      this.expectSym('(');
      const expr = this.parseExpr();
      this.expectSym(')');
      this.expectSym('{');
      const cases: { value: Expr | null; stmts: Stmt[] }[] = [];
      while (this.peek().type !== 'EOF' && !(this.peek().type === 'SYM' && this.peek().value === '}')) {
        let value: Expr | null = null;
        if (this.matchIdent('case')) {
          value = this.parseExpr();
          this.expectSym(':');
        } else if (this.matchIdent('default')) {
          this.expectSym(':');
        } else {
          throw new JavaCompileError("case or default expected", this.peek().line, this.peek().column);
        }
        const stmts: Stmt[] = [];
        while (
          this.peek().type !== 'EOF' &&
          !(this.peek().type === 'SYM' && this.peek().value === '}') &&
          !(this.peek().type === 'IDENT' && (this.peek().value === 'case' || this.peek().value === 'default'))
        ) {
          stmts.push(this.parseStmt());
        }
        cases.push({ value, stmts });
      }
      this.expectSym('}');
      return { kind: 'SWITCH', expr, cases, line: t.line };
    }
    if (this.matchIdent('try')) {
      const tryBlock: Stmt = { kind: 'BLOCK', stmts: this.parseBlock(), line: t.line };
      let catchVar = 'e';
      let catchBlock: Stmt = { kind: 'EMPTY', line: t.line };
      if (this.matchIdent('catch')) {
        this.expectSym('(');
        this.parseType();
        catchVar = this.expectIdent().value;
        this.expectSym(')');
        catchBlock = { kind: 'BLOCK', stmts: this.parseBlock(), line: this.peek().line };
      }
      let finallyBlock: Stmt | null = null;
      if (this.matchIdent('finally')) {
        finallyBlock = { kind: 'BLOCK', stmts: this.parseBlock(), line: this.peek().line };
      }
      return { kind: 'TRY_CATCH', tryBlock, catchVar, catchBlock, finallyBlock, line: t.line };
    }
    if (this.matchIdent('final')) {
      return this.parseVarDecl(true);
    }
    if (this.isTypeStart()) {
      return this.parseVarDecl(true);
    }
    const expr = this.parseExpr();
    this.expectSym(';', "';' expected");
    return { kind: 'EXPR_STMT', expr, line: t.line };
  }

  private parseVarDecl(consumeSemicolon: boolean): Stmt {
    const line = this.peek().line;
    const varType = this.parseType();
    const parseSingle = () => {
      const name = this.expectIdent('variable name expected').value;
      if (this.matchSym('[')) {
        this.expectSym(']');
        varType.isArray = true;
      }
      let init: Expr | null = null;
      if (this.matchSym('=')) {
        if (this.peek().type === 'SYM' && this.peek().value === '{') {
          init = this.parseArrayInit();
        } else {
          init = this.parseExpr();
        }
      }
      return { name, init };
    };

    const first = parseSingle();
    const extraDecls: { name: string; init: Expr | null }[] = [];
    while (this.matchSym(',')) {
      extraDecls.push(parseSingle());
    }
    if (consumeSemicolon) {
      this.expectSym(';', "';' expected");
    }
    return { kind: 'VAR_DECL', varType, name: first.name, init: first.init, extraDecls, line };
  }

  private parseArrayInit(): Expr {
    const line = this.peek().line;
    this.expectSym('{');
    const elements: Expr[] = [];
    if (!(this.peek().type === 'SYM' && this.peek().value === '}')) {
      do {
        elements.push(this.parseExpr());
      } while (this.matchSym(','));
    }
    this.expectSym('}');
    return { kind: 'ARRAY_INIT', elements, line };
  }

  private parseExpr(): Expr {
    return this.parseAssignment();
  }

  private parseAssignment(): Expr {
    const left = this.parseTernary();
    const t = this.peek();
    if (t.type === 'SYM' && ['=', '+=', '-=', '*=', '/=', '%=', '^=', '&=', '|='].includes(t.value)) {
      this.next();
      const value = this.parseAssignment();
      return { kind: 'ASSIGN', target: left, op: t.value, value, line: t.line };
    }
    return left;
  }

  private parseTernary(): Expr {
    const cond = this.parseOr();
    if (this.matchSym('?')) {
      const thenExpr = this.parseExpr();
      this.expectSym(':');
      const elseExpr = this.parseTernary();
      return { kind: 'TERNARY', cond, thenExpr, elseExpr, line: cond.line };
    }
    return cond;
  }

  private parseOr(): Expr {
    let left = this.parseAnd();
    while (this.matchSym('||')) {
      const right = this.parseAnd();
      left = { kind: 'BINARY', op: '||', left, right, line: left.line };
    }
    return left;
  }

  private parseAnd(): Expr {
    let left = this.parseBitOr();
    while (this.matchSym('&&')) {
      const right = this.parseBitOr();
      left = { kind: 'BINARY', op: '&&', left, right, line: left.line };
    }
    return left;
  }

  private parseBitOr(): Expr {
    let left = this.parseBitXor();
    while (this.matchSym('|')) {
      const right = this.parseBitXor();
      left = { kind: 'BINARY', op: '|', left, right, line: left.line };
    }
    return left;
  }

  private parseBitXor(): Expr {
    let left = this.parseBitAnd();
    while (this.matchSym('^')) {
      const right = this.parseBitAnd();
      left = { kind: 'BINARY', op: '^', left, right, line: left.line };
    }
    return left;
  }

  private parseBitAnd(): Expr {
    let left = this.parseEquality();
    while (this.matchSym('&')) {
      const right = this.parseEquality();
      left = { kind: 'BINARY', op: '&', left, right, line: left.line };
    }
    return left;
  }

  private parseEquality(): Expr {
    let left = this.parseRelational();
    while (this.peek().type === 'SYM' && (this.peek().value === '==' || this.peek().value === '!=')) {
      const op = this.next().value;
      const right = this.parseRelational();
      left = { kind: 'BINARY', op, left, right, line: left.line };
    }
    return left;
  }

  private parseRelational(): Expr {
    let left = this.parseAdd();
    while (
      (this.peek().type === 'SYM' && ['<', '<=', '>', '>='].includes(this.peek().value)) ||
      (this.peek().type === 'IDENT' && this.peek().value === 'instanceof')
    ) {
      const op = this.next().value;
      const right = this.parseAdd();
      left = { kind: 'BINARY', op, left, right, line: left.line };
    }
    return left;
  }

  private parseAdd(): Expr {
    let left = this.parseMul();
    while (this.peek().type === 'SYM' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.next().value;
      const right = this.parseMul();
      left = { kind: 'BINARY', op, left, right, line: left.line };
    }
    return left;
  }

  private parseMul(): Expr {
    let left = this.parseUnary();
    while (this.peek().type === 'SYM' && ['*', '/', '%'].includes(this.peek().value)) {
      const op = this.next().value;
      const right = this.parseUnary();
      left = { kind: 'BINARY', op, left, right, line: left.line };
    }
    return left;
  }

  private parseUnary(): Expr {
    const t = this.peek();
    if (t.type === 'SYM' && ['!', '-', '+', '++', '--'].includes(t.value)) {
      this.next();
      return { kind: 'UNARY', op: t.value, expr: this.parseUnary(), prefix: true, line: t.line };
    }
    // Cast check: (int) expr, (char) expr, (double) expr, (String) expr
    if (
      t.type === 'SYM' &&
      t.value === '(' &&
      this.peek(1).type === 'IDENT' &&
      ['int', 'double', 'float', 'long', 'char', 'boolean', 'String'].includes(this.peek(1).value) &&
      this.peek(2).type === 'SYM' &&
      this.peek(2).value === ')'
    ) {
      this.next();
      const targetType = this.parseType();
      this.expectSym(')');
      return { kind: 'CAST', targetType, expr: this.parseUnary(), line: t.line };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): Expr {
    let expr = this.parsePrimary();
    while (true) {
      const t = this.peek();
      if (this.matchSym('.')) {
        const prop = this.expectIdent('property or method name expected').value;
        expr = { kind: 'MEMBER', obj: expr, prop, line: t.line };
      } else if (this.matchSym('(')) {
        const args: Expr[] = [];
        if (!(this.peek().type === 'SYM' && this.peek().value === ')')) {
          do {
            args.push(this.parseExpr());
          } while (this.matchSym(','));
        }
        this.expectSym(')');
        expr = { kind: 'CALL', callee: expr, args, line: t.line };
      } else if (this.matchSym('[')) {
        const index = this.parseExpr();
        this.expectSym(']');
        expr = { kind: 'INDEX', obj: expr, index, line: t.line };
      } else if (t.type === 'SYM' && (t.value === '++' || t.value === '--')) {
        this.next();
        expr = { kind: 'UNARY', op: t.value, expr, prefix: false, line: t.line };
      } else {
        break;
      }
    }
    return expr;
  }

  private parsePrimary(): Expr {
    const t = this.peek();
    if (t.type === 'NUMBER') {
      this.next();
      const isDouble = t.value.includes('.');
      return {
        kind: 'LITERAL',
        value: isDouble ? parseFloat(t.value) : parseInt(t.value, 10),
        literalType: isDouble ? 'double' : 'int',
        line: t.line,
      };
    }
    if (t.type === 'STRING') {
      this.next();
      return { kind: 'LITERAL', value: t.value, literalType: 'String', line: t.line };
    }
    if (t.type === 'CHAR') {
      this.next();
      return { kind: 'LITERAL', value: t.value, literalType: 'char', line: t.line };
    }
    if (t.type === 'IDENT') {
      if (t.value === 'true' || t.value === 'false') {
        this.next();
        return { kind: 'LITERAL', value: t.value === 'true', literalType: 'boolean', line: t.line };
      }
      if (t.value === 'null') {
        this.next();
        return { kind: 'LITERAL', value: null, literalType: 'null', line: t.line };
      }
      if (t.value === 'this') {
        this.next();
        return { kind: 'THIS', line: t.line };
      }
      if (t.value === 'super') {
        this.next();
        return { kind: 'SUPER', line: t.line };
      }
      if (t.value === 'new') {
        this.next();
        const typeName = this.expectIdent('type expected after new').value;
        if (this.matchSym('<')) {
          let depth = 1;
          while (this.peek().type !== 'EOF' && depth > 0) {
            const tok = this.next();
            if (tok.value === '<') depth++;
            else if (tok.value === '>') depth--;
          }
        }
        if (this.matchSym('[')) {
          let sizeExpr: Expr | null = null;
          if (!(this.peek().type === 'SYM' && this.peek().value === ']')) {
            sizeExpr = this.parseExpr();
          }
          this.expectSym(']');
          let initElements: Expr[] | null = null;
          if (this.peek().type === 'SYM' && this.peek().value === '{') {
            const arrInit = this.parseArrayInit();
            if (arrInit.kind === 'ARRAY_INIT') initElements = arrInit.elements;
          }
          return { kind: 'NEW_ARRAY', elemType: typeName, sizeExpr, initElements, line: t.line };
        }
        this.expectSym('(');
        const args: Expr[] = [];
        if (!(this.peek().type === 'SYM' && this.peek().value === ')')) {
          do {
            args.push(this.parseExpr());
          } while (this.matchSym(','));
        }
        this.expectSym(')');
        return { kind: 'NEW_OBJ', className: typeName, args, line: t.line };
      }
      this.next();
      return { kind: 'IDENT', name: t.value, line: t.line };
    }
    if (this.matchSym('(')) {
      const expr = this.parseExpr();
      this.expectSym(')');
      return expr;
    }
    throw new JavaCompileError(`illegal start of expression near '${t.value || 'EOF'}'`, t.line, t.column);
  }
}

// Runtime objects & Interpreter
class JavaInstance {
  className: string;
  fields: Record<string, unknown>;
  constructor(className: string, fields: Record<string, unknown> = {}) {
    this.className = className;
    this.fields = fields;
  }
}

class JavaStringBuilder {
  buf = '';
  constructor(init = '') {
    this.buf = String(init ?? '');
  }
}

class JavaList {
  items: unknown[] = [];
}

class JavaMap {
  map = new Map<unknown, unknown>();
}

class JavaSet {
  set = new Set<unknown>();
}

interface EnvFrame {
  vars: Record<string, unknown>;
  varTypes?: Record<string, string>;
  parent: EnvFrame | null;
}

class Interpreter {
  private classes = new Map<string, ClassDef>();
  private stdout: string[] = [];
  private steps = 0;
  private readonly maxSteps = 150000;
  private startTime = Date.now();
  private readonly maxMs = 1500;

  constructor(classes: ClassDef[]) {
    for (const c of classes) {
      this.classes.set(c.name, c);
    }
  }

  getStdout(): string {
    return this.stdout.join('');
  }

  private tick() {
    this.steps++;
    if (this.steps > this.maxSteps) {
      throw new JavaRuntimeError('Execution step limit exceeded (possible infinite loop)');
    }
    if ((this.steps & 1023) === 0 && Date.now() - this.startTime > this.maxMs) {
      throw new JavaRuntimeError('Execution time limit exceeded (1500ms)');
    }
  }

  private lookupVar(env: EnvFrame, name: string): unknown {
    let cur: EnvFrame | null = env;
    while (cur) {
      if (Object.prototype.hasOwnProperty.call(cur.vars, name)) {
        return cur.vars[name];
      }
      cur = cur.parent;
    }
    throw new JavaRuntimeError(`cannot find symbol: variable ${name}`);
  }

  private assignVar(env: EnvFrame, name: string, op: string, val: unknown): unknown {
    let cur: EnvFrame | null = env;
    while (cur) {
      if (Object.prototype.hasOwnProperty.call(cur.vars, name)) {
        cur.vars[name] = this.applyAssignOp(cur.vars[name], op, val);
        return cur.vars[name];
      }
      cur = cur.parent;
    }
    if (Object.prototype.hasOwnProperty.call(env.vars, 'this')) {
      const inst = env.vars['this'] as JavaInstance;
      if (inst && Object.prototype.hasOwnProperty.call(inst.fields, name)) {
        inst.fields[name] = this.applyAssignOp(inst.fields[name], op, val);
        return inst.fields[name];
      }
    }
    throw new JavaRuntimeError(`cannot find symbol: variable ${name}`);
  }

  private applyAssignOp(prev: unknown, op: string, val: unknown): unknown {
    if (op === '=') return val;
    if (op === '+=') {
      if (typeof prev === 'string' || typeof val === 'string') return String(prev) + String(val);
      return Number(prev) + Number(val);
    }
    if (op === '-=') return Number(prev) - Number(val);
    if (op === '*=') return Number(prev) * Number(val);
    if (op === '/=') {
      if (Number(val) === 0) throw new JavaRuntimeError('ArithmeticException: / by zero');
      return Number.isInteger(prev) && Number.isInteger(val)
        ? Math.trunc(Number(prev) / Number(val))
        : Number(prev) / Number(val);
    }
    if (op === '%=') {
      if (Number(val) === 0) throw new JavaRuntimeError('ArithmeticException: / by zero');
      return Number(prev) % Number(val);
    }
    if (op === '^=') return (Number(prev) | 0) ^ (Number(val) | 0);
    if (op === '&=') return (Number(prev) | 0) & (Number(val) | 0);
    if (op === '|=') return (Number(prev) | 0) | (Number(val) | 0);
    return val;
  }

  private findMethod(className: string, name: string, argCount: number): { cls: ClassDef; method: MethodDef } | null {
    let curName: string | null = className;
    while (curName) {
      const cls = this.classes.get(curName);
      if (!cls) break;
      const m = cls.methods.find((mt) => mt.name === name && mt.params.length === argCount);
      if (m) return { cls, method: m };
      curName = cls.superClass;
    }
    return null;
  }

  private getHierarchy(className: string): ClassDef[] {
    const chain: ClassDef[] = [];
    let curName: string | null = className;
    while (curName) {
      const cls = this.classes.get(curName);
      if (!cls) break;
      chain.unshift(cls);
      curName = cls.superClass;
    }
    return chain;
  }

  invokeStatic(className: string, methodName: string, args: unknown[]): unknown {
    const found = this.findMethod(className, methodName, args.length);
    if (!found) {
      throw new JavaCompileError(`method ${methodName} with ${args.length} parameter(s) not found in class ${className}`, 1, 1);
    }
    return this.callMethod(found.cls, found.method, null, args);
  }

  private callMethod(cls: ClassDef, method: MethodDef, instance: JavaInstance | null, args: unknown[]): unknown {
    const vars: Record<string, unknown> = {};
    const varTypes: Record<string, string> = {};
    if (instance) {
      vars['this'] = instance;
    }
    for (let i = 0; i < method.params.length; i++) {
      vars[method.params[i].name] = args[i];
      varTypes[method.params[i].name] = method.params[i].type.name;
    }
    const env: EnvFrame = { vars, varTypes, parent: null };
    try {
      for (const stmt of method.body) {
        this.execStmt(stmt, env, cls.name);
      }
    } catch (sig) {
      if (sig instanceof ReturnSignal) {
        return sig.value;
      }
      throw sig;
    }
    if (!method.isConstructor && method.returnType.name !== 'void') {
      throw new JavaRuntimeError(`missing return statement in method ${method.name}`);
    }
    return undefined;
  }

  private constructObject(className: string, args: unknown[]): JavaInstance {
    const cls = this.classes.get(className);
    if (!cls) throw new JavaRuntimeError(`cannot find symbol: class ${className}`);
    const inst = new JavaInstance(className);
    const chain = this.getHierarchy(className);
    for (const c of chain) {
      for (const f of c.fields) {
        inst.fields[f.name] = f.init ? this.evalExpr(f.init, { vars: { this: inst }, parent: null }, c.name) : this.defaultVal(f.type);
      }
    }
    const ctor = cls.constructors.find((ct) => ct.params.length === args.length);
    if (ctor) {
      const vars: Record<string, unknown> = { this: inst };
      for (let i = 0; i < ctor.params.length; i++) {
        vars[ctor.params[i].name] = args[i];
      }
      const env: EnvFrame = { vars, parent: null };
      for (const stmt of ctor.body) {
        // Handle super(...) call as first statement
        if (
          stmt.kind === 'EXPR_STMT' &&
          stmt.expr.kind === 'CALL' &&
          stmt.expr.callee.kind === 'SUPER'
        ) {
          if (cls.superClass) {
            const supCls = this.classes.get(cls.superClass);
            const supArgs = stmt.expr.args.map((a) => this.evalExpr(a, env, cls.name));
            const supCtor = supCls?.constructors.find((ct) => ct.params.length === supArgs.length);
            if (supCls && supCtor) {
              this.callMethod(supCls, supCtor, inst, supArgs);
            }
          }
          continue;
        }
        this.execStmt(stmt, env, cls.name);
      }
    }
    return inst;
  }

  private defaultVal(t: TypeRef): unknown {
    if (t.isArray) return null;
    if (t.name === 'int' || t.name === 'long' || t.name === 'double' || t.name === 'float') return 0;
    if (t.name === 'boolean') return false;
    if (t.name === 'char') return '\0';
    return null;
  }

  private execStmt(stmt: Stmt, env: EnvFrame, currentClass: string): void {
    this.tick();
    switch (stmt.kind) {
      case 'EMPTY':
        return;
      case 'BLOCK': {
        const inner: EnvFrame = { vars: {}, parent: env };
        for (const s of stmt.stmts) {
          this.execStmt(s, inner, currentClass);
        }
        return;
      }
      case 'VAR_DECL': {
        if (!env.varTypes) env.varTypes = {};
        let val: unknown = this.defaultVal(stmt.varType);
        if (stmt.init) {
          val = this.evalExpr(stmt.init, env, currentClass);
        }
        env.vars[stmt.name] = val;
        env.varTypes[stmt.name] = stmt.varType.name;
        if (stmt.extraDecls) {
          for (const d of stmt.extraDecls) {
            const extraVal = d.init ? this.evalExpr(d.init, env, currentClass) : this.defaultVal(stmt.varType);
            env.vars[d.name] = extraVal;
            env.varTypes[d.name] = stmt.varType.name;
          }
        }
        return;
      }
      case 'EXPR_STMT':
        this.evalExpr(stmt.expr, env, currentClass);
        return;
      case 'RETURN': {
        const val = stmt.expr ? this.evalExpr(stmt.expr, env, currentClass) : undefined;
        throw new ReturnSignal(val);
      }
      case 'BREAK':
        throw new BreakSignal();
      case 'CONTINUE':
        throw new ContinueSignal();
      case 'THROW': {
        const val = this.evalExpr(stmt.expr, env, currentClass);
        throw new JavaRuntimeError(String(val ?? 'Exception thrown'));
      }
      case 'IF': {
        const cond = Boolean(this.evalExpr(stmt.cond, env, currentClass));
        if (cond) this.execStmt(stmt.thenBranch, env, currentClass);
        else if (stmt.elseBranch) this.execStmt(stmt.elseBranch, env, currentClass);
        return;
      }
      case 'WHILE': {
        while (Boolean(this.evalExpr(stmt.cond, env, currentClass))) {
          this.tick();
          try {
            this.execStmt(stmt.body, env, currentClass);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }
      case 'DO_WHILE': {
        do {
          this.tick();
          try {
            this.execStmt(stmt.body, env, currentClass);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        } while (Boolean(this.evalExpr(stmt.cond, env, currentClass)));
        return;
      }
      case 'FOR': {
        const loopEnv: EnvFrame = { vars: {}, parent: env };
        if (stmt.init) this.execStmt(stmt.init, loopEnv, currentClass);
        while (!stmt.cond || Boolean(this.evalExpr(stmt.cond, loopEnv, currentClass))) {
          this.tick();
          try {
            this.execStmt(stmt.body, loopEnv, currentClass);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) {
              if (stmt.update) this.evalExpr(stmt.update, loopEnv, currentClass);
              continue;
            }
            throw sig;
          }
          if (stmt.update) this.evalExpr(stmt.update, loopEnv, currentClass);
        }
        return;
      }
      case 'FOR_EACH': {
        const col = this.evalExpr(stmt.iterable, env, currentClass);
        const items = Array.isArray(col)
          ? col
          : col instanceof JavaList
            ? col.items
            : col instanceof JavaSet
              ? Array.from(col.set)
              : null;
        if (!items) throw new JavaRuntimeError('for-each target is not iterable');
        for (const item of items) {
          this.tick();
          const loopEnv: EnvFrame = { vars: { [stmt.varName]: item }, parent: env };
          try {
            this.execStmt(stmt.body, loopEnv, currentClass);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }
      case 'SWITCH': {
        const target = this.evalExpr(stmt.expr, env, currentClass);
        let matched = false;
        try {
          for (const c of stmt.cases) {
            if (!matched) {
              if (c.value === null) {
                matched = true;
              } else {
                const cv = this.evalExpr(c.value, env, currentClass);
                if (cv === target) matched = true;
              }
            }
            if (matched) {
              for (const s of c.stmts) {
                this.execStmt(s, env, currentClass);
              }
            }
          }
        } catch (sig) {
          if (!(sig instanceof BreakSignal)) throw sig;
        }
        return;
      }
      case 'TRY_CATCH': {
        try {
          this.execStmt(stmt.tryBlock, env, currentClass);
        } catch (err) {
          if (err instanceof ReturnSignal || err instanceof BreakSignal || err instanceof ContinueSignal) {
            throw err;
          }
          const catchEnv: EnvFrame = {
            vars: { [stmt.catchVar]: err instanceof Error ? err.message : String(err) },
            parent: env,
          };
          this.execStmt(stmt.catchBlock, catchEnv, currentClass);
        } finally {
          if (stmt.finallyBlock) {
            this.execStmt(stmt.finallyBlock, env, currentClass);
          }
        }
      }
    }
  }

  private lookupVarType(env: EnvFrame, name: string): string | null {
    let cur: EnvFrame | null = env;
    while (cur) {
      if (cur.varTypes && Object.prototype.hasOwnProperty.call(cur.varTypes, name)) {
        return cur.varTypes[name];
      }
      cur = cur.parent;
    }
    return null;
  }

  private isFloatingExpr(expr: Expr, env: EnvFrame): boolean {
    if (expr.kind === 'LITERAL') return expr.literalType === 'double';
    if (expr.kind === 'CAST') return expr.targetType.name === 'double' || expr.targetType.name === 'float';
    if (expr.kind === 'IDENT') {
      const vt = this.lookupVarType(env, expr.name);
      return vt === 'double' || vt === 'float';
    }
    if (expr.kind === 'UNARY') return this.isFloatingExpr(expr.expr, env);
    if (expr.kind === 'BINARY') {
      return this.isFloatingExpr(expr.left, env) || this.isFloatingExpr(expr.right, env);
    }
    if (expr.kind === 'TERNARY') {
      return this.isFloatingExpr(expr.thenExpr, env) || this.isFloatingExpr(expr.elseExpr, env);
    }
    return false;
  }

  private isCharExpr(expr: Expr, env: EnvFrame): boolean {
    if (expr.kind === 'LITERAL') return expr.literalType === 'char';
    if (expr.kind === 'CAST') return expr.targetType.name === 'char';
    if (expr.kind === 'IDENT') return this.lookupVarType(env, expr.name) === 'char';
    if (expr.kind === 'CALL' && expr.callee.kind === 'MEMBER') {
      return expr.callee.prop === 'charAt';
    }
    return false;
  }

  private evalExpr(expr: Expr, env: EnvFrame, currentClass: string): unknown {
    this.tick();
    switch (expr.kind) {
      case 'LITERAL':
        return expr.value;
      case 'THIS':
        return this.lookupVar(env, 'this');
      case 'IDENT': {
        try {
          return this.lookupVar(env, expr.name);
        } catch {
          if (Object.prototype.hasOwnProperty.call(env.vars, 'this')) {
            const inst = env.vars['this'] as JavaInstance;
            if (inst && Object.prototype.hasOwnProperty.call(inst.fields, expr.name)) {
              return inst.fields[expr.name];
            }
          }
          // Might be a static class namespace like Math, Arrays, Integer, Character, System, Collections
          if (['Math', 'Arrays', 'Integer', 'Double', 'Character', 'String', 'System', 'Collections'].includes(expr.name)) {
            return { __namespace: expr.name };
          }
          if (this.classes.has(expr.name)) {
            return { __namespace: expr.name };
          }
          throw new JavaRuntimeError(`cannot find symbol: variable ${expr.name}`);
        }
      }
      case 'ARRAY_INIT':
        return expr.elements.map((e) => this.evalExpr(e, env, currentClass));
      case 'NEW_ARRAY': {
        if (expr.initElements) {
          return expr.initElements.map((e) => this.evalExpr(e, env, currentClass));
        }
        const size = expr.sizeExpr ? Number(this.evalExpr(expr.sizeExpr, env, currentClass)) : 0;
        if (size < 0 || size > 100000) throw new JavaRuntimeError(`Negative or oversized array size: ${size}`);
        const def =
          expr.elemType === 'int' || expr.elemType === 'double'
            ? 0
            : expr.elemType === 'boolean'
              ? false
              : expr.elemType === 'char'
                ? '\0'
                : null;
        return Array.from({ length: size }, () => def);
      }
      case 'NEW_OBJ': {
        const args = expr.args.map((a) => this.evalExpr(a, env, currentClass));
        if (expr.className === 'StringBuilder') return new JavaStringBuilder(args[0] as string);
        if (expr.className === 'ArrayList' || expr.className === 'List' || expr.className === 'Stack') return new JavaList();
        if (expr.className === 'HashMap' || expr.className === 'Map') return new JavaMap();
        if (expr.className === 'HashSet' || expr.className === 'Set') return new JavaSet();
        if (expr.className === 'String') return String(args[0] ?? '');
        return this.constructObject(expr.className, args);
      }
      case 'CAST': {
        const val = this.evalExpr(expr.expr, env, currentClass);
        const t = expr.targetType.name;
        if (t === 'int' || t === 'long') {
          if (typeof val === 'string' && val.length === 1) return val.charCodeAt(0);
          return Math.trunc(Number(val));
        }
        if (t === 'double' || t === 'float') return Number(val);
        if (t === 'char') return String.fromCharCode(Number(val));
        if (t === 'String') return String(val);
        return val;
      }
      case 'ASSIGN': {
        const val = this.evalExpr(expr.value, env, currentClass);
        if (expr.target.kind === 'IDENT') {
          return this.assignVar(env, expr.target.name, expr.op, val);
        }
        if (expr.target.kind === 'MEMBER') {
          const obj = this.evalExpr(expr.target.obj, env, currentClass);
          if (obj instanceof JavaInstance) {
            obj.fields[expr.target.prop] = this.applyAssignOp(obj.fields[expr.target.prop], expr.op, val);
            return obj.fields[expr.target.prop];
          }
        }
        if (expr.target.kind === 'INDEX') {
          const arr = this.evalExpr(expr.target.obj, env, currentClass);
          const idx = Number(this.evalExpr(expr.target.index, env, currentClass));
          if (!Array.isArray(arr)) throw new JavaRuntimeError('array required');
          if (idx < 0 || idx >= arr.length) {
            throw new JavaRuntimeError(`ArrayIndexOutOfBoundsException: Index ${idx} out of bounds for length ${arr.length}`);
          }
          arr[idx] = this.applyAssignOp(arr[idx], expr.op, val);
          return arr[idx];
        }
        throw new JavaCompileError('unexpected type: variable required', expr.line, 1);
      }
      case 'TERNARY': {
        return Boolean(this.evalExpr(expr.cond, env, currentClass))
          ? this.evalExpr(expr.thenExpr, env, currentClass)
          : this.evalExpr(expr.elseExpr, env, currentClass);
      }
      case 'UNARY': {
        if (expr.op === '!') return !Boolean(this.evalExpr(expr.expr, env, currentClass));
        if (expr.op === '-') return -Number(this.evalExpr(expr.expr, env, currentClass));
        if (expr.op === '+') return +Number(this.evalExpr(expr.expr, env, currentClass));
        if (expr.op === '++' || expr.op === '--') {
          const delta = expr.op === '++' ? 1 : -1;
          if (expr.expr.kind === 'IDENT') {
            const cur = Number(this.lookupVar(env, expr.expr.name));
            const next = cur + delta;
            this.assignVar(env, expr.expr.name, '=', next);
            return expr.prefix ? next : cur;
          }
          if (expr.expr.kind === 'INDEX') {
            const arr = this.evalExpr(expr.expr.obj, env, currentClass) as unknown[];
            const idx = Number(this.evalExpr(expr.expr.index, env, currentClass));
            const cur = Number(arr[idx]);
            const next = cur + delta;
            arr[idx] = next;
            return expr.prefix ? next : cur;
          }
        }
        return undefined;
      }
      case 'BINARY': {
        if (expr.op === '&&') {
          return Boolean(this.evalExpr(expr.left, env, currentClass)) && Boolean(this.evalExpr(expr.right, env, currentClass));
        }
        if (expr.op === '||') {
          return Boolean(this.evalExpr(expr.left, env, currentClass)) || Boolean(this.evalExpr(expr.right, env, currentClass));
        }
        const l = this.evalExpr(expr.left, env, currentClass);
        const r = this.evalExpr(expr.right, env, currentClass);
        const toCharOrNum = (v: unknown) =>
          typeof v === 'string' && v.length === 1 && (typeof l === 'number' || typeof r === 'number' || (typeof l === 'string' && l.length === 1 && expr.op !== '+'))
            ? v.charCodeAt(0)
            : v;

        const assertNotNull = (v: unknown) => {
          if (v === null || v === undefined) {
            throw new JavaRuntimeError('NullPointerException: Cannot unbox null value');
          }
        };

        switch (expr.op) {
          case '+':
            if (typeof l === 'string' || typeof r === 'string') {
              if (typeof l === 'string' && l.length === 1 && typeof r === 'number' && this.isCharExpr(expr.left, env)) {
                // In Java: 'a' + 1 == 98
                return l.charCodeAt(0) + r;
              }
              if (typeof l === 'number' && typeof r === 'string' && r.length === 1 && this.isCharExpr(expr.right, env)) {
                return l + r.charCodeAt(0);
              }
              return String(l) + String(r);
            }
            assertNotNull(l);
            assertNotNull(r);
            return Number(l) + Number(r);
          case '-': {
            assertNotNull(l);
            assertNotNull(r);
            const ln = typeof l === 'string' && l.length === 1 ? l.charCodeAt(0) : Number(l);
            const rn = typeof r === 'string' && r.length === 1 ? r.charCodeAt(0) : Number(r);
            return ln - rn;
          }
          case '*':
            assertNotNull(l);
            assertNotNull(r);
            return Number(toCharOrNum(l)) * Number(toCharOrNum(r));
          case '/': {
            assertNotNull(l);
            assertNotNull(r);
            const rv = Number(r);
            if (rv === 0) throw new JavaRuntimeError('ArithmeticException: / by zero');
            const isFloat =
              this.isFloatingExpr(expr.left, env) ||
              this.isFloatingExpr(expr.right, env) ||
              !Number.isInteger(l) ||
              !Number.isInteger(r);
            if (!isFloat) return Math.trunc(Number(l) / rv);
            return Number(l) / rv;
          }
          case '%': {
            assertNotNull(l);
            assertNotNull(r);
            const rv = Number(r);
            if (rv === 0) throw new JavaRuntimeError('ArithmeticException: / by zero');
            return Number(l) % rv;
          }
          case '==':
            return l === r;
          case '!=':
            return l !== r;
          case '<': {
            assertNotNull(l);
            assertNotNull(r);
            const ln = typeof l === 'string' && l.length === 1 ? l.charCodeAt(0) : Number(l);
            const rn = typeof r === 'string' && r.length === 1 ? r.charCodeAt(0) : Number(r);
            return ln < rn;
          }
          case '<=': {
            assertNotNull(l);
            assertNotNull(r);
            const ln = typeof l === 'string' && l.length === 1 ? l.charCodeAt(0) : Number(l);
            const rn = typeof r === 'string' && r.length === 1 ? r.charCodeAt(0) : Number(r);
            return ln <= rn;
          }
          case '>': {
            assertNotNull(l);
            assertNotNull(r);
            const ln = typeof l === 'string' && l.length === 1 ? l.charCodeAt(0) : Number(l);
            const rn = typeof r === 'string' && r.length === 1 ? r.charCodeAt(0) : Number(r);
            return ln > rn;
          }
          case '>=': {
            assertNotNull(l);
            assertNotNull(r);
            const ln = typeof l === 'string' && l.length === 1 ? l.charCodeAt(0) : Number(l);
            const rn = typeof r === 'string' && r.length === 1 ? r.charCodeAt(0) : Number(r);
            return ln >= rn;
          }
          case '&':
            assertNotNull(l);
            assertNotNull(r);
            return (Number(l) | 0) & (Number(r) | 0);
          case '^':
            assertNotNull(l);
            assertNotNull(r);
            return (Number(l) | 0) ^ (Number(r) | 0);
          case '|':
            assertNotNull(l);
            assertNotNull(r);
            return (Number(l) | 0) | (Number(r) | 0);
        }
        return undefined;
      }
      case 'INDEX': {
        const obj = this.evalExpr(expr.obj, env, currentClass);
        const idx = Number(this.evalExpr(expr.index, env, currentClass));
        if (!Array.isArray(obj)) throw new JavaRuntimeError('array required');
        if (idx < 0 || idx >= obj.length) {
          throw new JavaRuntimeError(`ArrayIndexOutOfBoundsException: Index ${idx} out of bounds for length ${obj.length}`);
        }
        return obj[idx];
      }
      case 'MEMBER': {
        const obj = this.evalExpr(expr.obj, env, currentClass);
        if (obj === null || obj === undefined) throw new JavaRuntimeError('NullPointerException');
        if (Array.isArray(obj) && expr.prop === 'length') return obj.length;
        if (obj instanceof JavaInstance) return obj.fields[expr.prop];
        if (typeof obj === 'object' && obj !== null && '__namespace' in obj) {
          const ns = (obj as { __namespace: string }).__namespace;
          if (ns === 'System' && expr.prop === 'out') return { __namespace: 'System.out' };
          if (ns === 'Integer' && expr.prop === 'MIN_VALUE') return -2147483648;
          if (ns === 'Integer' && expr.prop === 'MAX_VALUE') return 2147483647;
          return { __namespace: `${ns}.${expr.prop}` };
        }
        throw new JavaRuntimeError(`cannot access property '${expr.prop}'`);
      }
      case 'CALL': {
        const args = expr.args.map((a) => this.evalExpr(a, env, currentClass));
        if (expr.callee.kind === 'IDENT') {
          const found = this.findMethod(currentClass, expr.callee.name, args.length);
          if (found) {
            const self = Object.prototype.hasOwnProperty.call(env.vars, 'this')
              ? (env.vars['this'] as JavaInstance)
              : null;
            return this.callMethod(found.cls, found.method, found.method.isStatic ? null : self, args);
          }
          throw new JavaRuntimeError(`cannot find symbol: method ${expr.callee.name}`);
        }
        if (expr.callee.kind === 'MEMBER') {
          const prop = expr.callee.prop;
          // super.method(...)
          if (expr.callee.obj.kind === 'SUPER') {
            const curCls = this.classes.get(currentClass);
            const supName = curCls?.superClass;
            if (!supName) throw new JavaRuntimeError('no superclass for super call');
            const found = this.findMethod(supName, prop, args.length);
            if (!found) throw new JavaRuntimeError(`super method ${prop} not found`);
            const self = env.vars['this'] as JavaInstance;
            return this.callMethod(found.cls, found.method, self, args);
          }
          const target = this.evalExpr(expr.callee.obj, env, currentClass);
          if (target === null || target === undefined) throw new JavaRuntimeError('NullPointerException');

          // Namespace static calls
          if (typeof target === 'object' && target !== null && '__namespace' in target) {
            const ns = (target as { __namespace: string }).__namespace;
            if (ns === 'System.out') {
              if (prop === 'println') {
                this.stdout.push((args[0] !== undefined ? String(args[0]) : '') + '\n');
                return undefined;
              }
              if (prop === 'print') {
                this.stdout.push(args[0] !== undefined ? String(args[0]) : '');
                return undefined;
              }
            }
            if (ns === 'Math') {
              if (prop === 'max') return Math.max(Number(args[0]), Number(args[1]));
              if (prop === 'min') return Math.min(Number(args[0]), Number(args[1]));
              if (prop === 'abs') return Math.abs(Number(args[0]));
              if (prop === 'pow') return Math.pow(Number(args[0]), Number(args[1]));
              if (prop === 'sqrt') return Math.sqrt(Number(args[0]));
              if (prop === 'floor') return Math.floor(Number(args[0]));
              if (prop === 'ceil') return Math.ceil(Number(args[0]));
              if (prop === 'round') return Math.round(Number(args[0]));
            }
            if (ns === 'Integer') {
              if (prop === 'parseInt') {
                const s = String(args[0]).trim();
                if (!/^-?\d+$/.test(s)) throw new JavaRuntimeError(`NumberFormatException: For input string: "${args[0]}"`);
                return parseInt(s, 10);
              }
              if (prop === 'toString') return String(args[0]);
            }
            if (ns === 'String' && prop === 'valueOf') return String(args[0]);
            if (ns === 'Character') {
              const ch = String(args[0] ?? '');
              if (prop === 'isDigit') return /^[0-9]$/.test(ch);
              if (prop === 'isLetter') return /^[a-zA-Z]$/.test(ch);
              if (prop === 'isLetterOrDigit') return /^[a-zA-Z0-9]$/.test(ch);
              if (prop === 'toLowerCase') return ch.toLowerCase();
              if (prop === 'toUpperCase') return ch.toUpperCase();
            }
            if (ns === 'Arrays') {
              if (prop === 'sort' && Array.isArray(args[0])) {
                (args[0] as unknown[]).sort((a, b) => {
                  if (typeof a === 'string' && typeof b === 'string') {
                    return a < b ? -1 : a > b ? 1 : 0;
                  }
                  return Number(a) - Number(b);
                });
                return undefined;
              }
              if (prop === 'equals') {
                return deepEqual(args[0], args[1]);
              }
              if (prop === 'toString' && Array.isArray(args[0])) {
                return '[' + (args[0] as unknown[]).join(', ') + ']';
              }
            }
            if (ns === 'Collections') {
              if (prop === 'sort' && args[0] instanceof JavaList) {
                args[0].items.sort((a, b) => Number(a) - Number(b));
                return undefined;
              }
              if (prop === 'reverse' && args[0] instanceof JavaList) {
                args[0].items.reverse();
                return undefined;
              }
            }
            if (this.classes.has(ns)) {
              return this.invokeStatic(ns, prop, args);
            }
          }

          // String instance methods
          if (typeof target === 'string') {
            switch (prop) {
              case 'length': return target.length;
              case 'charAt': {
                const idx = Number(args[0]);
                if (idx < 0 || idx >= target.length) throw new JavaRuntimeError(`StringIndexOutOfBoundsException: Index ${idx} out of bounds for length ${target.length}`);
                return target.charAt(idx);
              }
              case 'substring':
                return args.length === 1
                  ? target.substring(Number(args[0]))
                  : target.substring(Number(args[0]), Number(args[1]));
              case 'equals': return target === String(args[0]);
              case 'equalsIgnoreCase': return target.toLowerCase() === String(args[0]).toLowerCase();
              case 'toLowerCase': return target.toLowerCase();
              case 'toUpperCase': return target.toUpperCase();
              case 'trim': return target.trim();
              case 'indexOf': return target.indexOf(String(args[0]));
              case 'contains': return target.includes(String(args[0]));
              case 'replace': return target.split(String(args[0])).join(String(args[1]));
              case 'split': {
                const pat = String(args[0]);
                try {
                  return target.split(new RegExp(pat));
                } catch {
                  return target.split(pat);
                }
              }
              case 'toCharArray': return target.split('');
              case 'isEmpty': return target.length === 0;
              case 'startsWith': return target.startsWith(String(args[0]));
              case 'endsWith': return target.endsWith(String(args[0]));
            }
          }

          // StringBuilder instance methods
          if (target instanceof JavaStringBuilder) {
            if (prop === 'append') {
              target.buf += String(args[0] ?? '');
              return target;
            }
            if (prop === 'reverse') {
              target.buf = target.buf.split('').reverse().join('');
              return target;
            }
            if (prop === 'toString') return target.buf;
            if (prop === 'length') return target.buf.length;
          }

          // ArrayList / Stack instance methods
          if (target instanceof JavaList) {
            if (prop === 'add' || prop === 'push') {
              target.items.push(args[0]);
              return prop === 'push' ? args[0] : true;
            }
            if (prop === 'pop') {
              if (target.items.length === 0) throw new JavaRuntimeError('EmptyStackException');
              return target.items.pop();
            }
            if (prop === 'peek') {
              if (target.items.length === 0) throw new JavaRuntimeError('EmptyStackException');
              return target.items[target.items.length - 1];
            }
            if (prop === 'get') return target.items[Number(args[0])];
            if (prop === 'set') {
              const old = target.items[Number(args[0])];
              target.items[Number(args[0])] = args[1];
              return old;
            }
            if (prop === 'size') return target.items.length;
            if (prop === 'contains') return target.items.includes(args[0]);
            if (prop === 'isEmpty' || prop === 'empty') return target.items.length === 0;
            if (prop === 'remove') return target.items.splice(Number(args[0]), 1)[0];
          }

          // HashMap instance methods
          if (target instanceof JavaMap) {
            if (prop === 'put') {
              const old = target.map.get(args[0]) ?? null;
              target.map.set(args[0], args[1]);
              return old;
            }
            if (prop === 'get') return target.map.get(args[0]) ?? null;
            if (prop === 'getOrDefault') return target.map.has(args[0]) ? target.map.get(args[0]) : args[1];
            if (prop === 'containsKey') return target.map.has(args[0]);
            if (prop === 'containsValue') return Array.from(target.map.values()).includes(args[0]);
            if (prop === 'size') return target.map.size;
            if (prop === 'keySet') return Array.from(target.map.keys());
          }

          // HashSet instance methods
          if (target instanceof JavaSet) {
            if (prop === 'add') {
              const had = target.set.has(args[0]);
              target.set.add(args[0]);
              return !had;
            }
            if (prop === 'contains') return target.set.has(args[0]);
            if (prop === 'size') return target.set.size;
          }

          // User-defined class instance method
          if (target instanceof JavaInstance) {
            const found = this.findMethod(target.className, prop, args.length);
            if (!found) throw new JavaRuntimeError(`cannot find symbol: method ${prop} on ${target.className}`);
            return this.callMethod(found.cls, found.method, target, args);
          }

          throw new JavaRuntimeError(`cannot invoke method ${prop}()`);
        }
      }
    }
    return undefined;
  }
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  return a === b;
}

function formatValue(val: unknown): string {
  if (Array.isArray(val)) return `[${val.map(formatValue).join(', ')}]`;
  if (typeof val === 'string') return `"${val}"`;
  if (val === undefined) return 'void';
  return String(val);
}

export function executeJavaChallenge(
  sourceCode: string,
  className: string,
  methodName: string,
  testCases: TestCaseDef[]
): ExecutionResponse {
  const start = Date.now();
  const compileErrors: CompileErrorItem[] = [];

  for (const pat of RESTRICTED_APIS) {
    if (pat.test(sourceCode)) {
      return {
        compiled: false,
        compileErrors: [
          {
            line: 1,
            column: 1,
            message: 'SecurityException: Filesystem, network, and process execution APIs are restricted in CodeScape Sandbox.',
          },
        ],
        stdout: '',
        testResults: [],
        allPassed: false,
        executionTimeMs: Date.now() - start,
        securityBlocked: true,
      };
    }
  }

  let parsedClasses: ClassDef[];
  try {
    const tokens = tokenize(sourceCode);
    const parser = new Parser(tokens);
    parsedClasses = parser.parseProgram().classes;
  } catch (err) {
    if (err instanceof JavaCompileError) {
      compileErrors.push({ line: err.line, column: err.column, message: err.message });
    } else {
      compileErrors.push({ line: 1, column: 1, message: err instanceof Error ? err.message : String(err) });
    }
    return {
      compiled: false,
      compileErrors,
      stdout: '',
      testResults: [],
      allPassed: false,
      executionTimeMs: Date.now() - start,
    };
  }

  const targetClass = parsedClasses.find((c) => c.name === className) ?? parsedClasses[0];
  if (!targetClass) {
    return {
      compiled: false,
      compileErrors: [{ line: 1, column: 1, message: `class ${className} not found` }],
      stdout: '',
      testResults: [],
      allPassed: false,
      executionTimeMs: Date.now() - start,
    };
  }

  const targetMethod = targetClass.methods.find((m) => m.name === methodName);
  if (!targetMethod) {
    return {
      compiled: false,
      compileErrors: [{ line: 1, column: 1, message: `method ${methodName} not found in class ${targetClass.name}` }],
      stdout: '',
      testResults: [],
      allPassed: false,
      executionTimeMs: Date.now() - start,
    };
  }

  const testResults: TestCaseResult[] = [];
  let combinedStdout = '';
  let runtimeError: string | undefined;

  for (const tc of testCases) {
    const interp = new Interpreter(parsedClasses);
    // Clone array args so player mutation doesn't corrupt display or subsequent tests
    const clonedArgs = tc.args.map((a) => (Array.isArray(a) ? [...a] : a));
    const inputDisplay = clonedArgs.map(formatValue).join(', ');
    const expectedDisplay = formatValue(tc.expected);
    try {
      const actual = interp.invokeStatic(targetClass.name, methodName, clonedArgs);
      if (interp.getStdout()) {
        combinedStdout += interp.getStdout();
      }
      const passed = deepEqual(actual, tc.expected);
      testResults.push({
        testId: tc.id,
        label: tc.label,
        passed,
        inputDisplay,
        expectedDisplay,
        actualDisplay: formatValue(actual),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (err instanceof JavaCompileError) {
        return {
          compiled: false,
          compileErrors: [{ line: err.line, column: err.column, message: err.message }],
          stdout: combinedStdout,
          testResults: [],
          allPassed: false,
          executionTimeMs: Date.now() - start,
        };
      }
      runtimeError = msg;
      testResults.push({
        testId: tc.id,
        label: tc.label,
        passed: false,
        inputDisplay,
        expectedDisplay,
        actualDisplay: 'Runtime Error',
        error: msg,
      });
    }
  }

  const allPassed = testResults.length > 0 && testResults.every((r) => r.passed);
  return {
    compiled: true,
    compileErrors: [],
    runtimeError,
    stdout: combinedStdout,
    testResults,
    allPassed,
    executionTimeMs: Math.max(1, Date.now() - start),
  };
}
