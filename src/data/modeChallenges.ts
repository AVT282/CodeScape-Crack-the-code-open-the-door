import type { JavaChallengeDef } from '../types.ts';
import { EXTRA_DEBUG_CHALLENGES, EXTRA_WRITE_CODE_CHALLENGES } from './modeChallengesExtra.ts';

export const DEBUG_CHALLENGES: JavaChallengeDef[] = [
  {
    id: 'dbg-1',
    modeLevel: 1,
    title: 'Missing Semicolon & Wrong Operator',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Syntax Errors',
    bugType: 'Syntax & Arithmetic Error',
    symptom: "Line 3: error: ';' expected — and returns difference instead of sum.",
    problemStatement:
      'The method `sumPair(int a, int b)` fails to compile due to a missing semicolon and computes `a - b` instead of `a + b`. Repair the code so it compiles and returns the sum.',
    className: 'Solution',
    methodName: 'sumPair',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int sumPair(int a, int b) {
    int total = a - b
    return total;
  }
}`,
    hints: [
      'Every statement in Java must terminate with a semicolon (;).',
      'Look at line 3: both the semicolon and the arithmetic operator are wrong.',
      'Change line 3 to `int total = a + b;`.',
    ],
    relatedTopicId: 'java-basics-structure',
    tokenReward: 20,
    testCases: [
      { id: 'd1-1', label: '15 + 27', args: [15, 27], expected: 42, isExample: true },
      { id: 'd1-2', label: '-4 + 10', args: [-4, 10], expected: 6, isExample: true },
      { id: 'd1-3', label: '0 + 0', args: [0, 0], expected: 0 },
    ],
  },
  {
    id: 'dbg-2',
    modeLevel: 2,
    title: 'Assignment (=) Inside If Condition',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Syntax & Conditions',
    bugType: 'Assignment vs Equality Operator',
    symptom: 'Line 3: incompatible types: int cannot be converted to boolean (used `=` instead of `==`).',
    problemStatement:
      'Fix `isLuckySeven(int n)` so it returns `true` when `n` equals `7`, and `false` otherwise.',
    className: 'Solution',
    methodName: 'isLuckySeven',
    returnType: 'boolean',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static boolean isLuckySeven(int n) {
    if (n = 7) {
      return true;
    }
    return false;
  }
}`,
    hints: [
      'A single `=` assigns a value; comparison requires two equal signs.',
      'Inspect the condition inside `if (...)` on line 3.',
      'Replace `n = 7` with `n == 7`.',
    ],
    relatedTopicId: 'operators-logical',
    tokenReward: 20,
    testCases: [
      { id: 'd2-1', label: 'n = 7', args: [7], expected: true, isExample: true },
      { id: 'd2-2', label: 'n = 5', args: [5], expected: false, isExample: true },
      { id: 'd2-3', label: 'n = -7', args: [-7], expected: false },
    ],
  },
  {
    id: 'dbg-3',
    modeLevel: 3,
    title: 'Integer Division Precision Bug',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Data Types & Casting',
    bugType: 'Integer Truncation Error',
    symptom: 'Logic Error: `averageOfTwo(5, 2)` returns `3.0` or `3` instead of `3.5`.',
    problemStatement:
      'In Java, dividing two `int` values drops the fractional part before storing into a `double`. Fix `averageOfTwo(int a, int b)` so it returns the exact decimal average.',
    className: 'Solution',
    methodName: 'averageOfTwo',
    returnType: 'double',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static double averageOfTwo(int a, int b) {
    double avg = (a + b) / 2;
    return avg;
  }
}`,
    hints: [
      'In `(a + b) / 2`, both sides of `/` are `int`, so Java performs integer division.',
      'Make at least one operand a `double` (e.g., `2.0`).',
      'Change `/ 2` to `/ 2.0` on line 3.',
    ],
    relatedTopicId: 'data-types-casting',
    tokenReward: 25,
    testCases: [
      { id: 'd3-1', label: '5 and 2', args: [5, 2], expected: 3.5, isExample: true },
      { id: 'd3-2', label: '4 and 6', args: [4, 6], expected: 5, isExample: true },
      { id: 'd3-3', label: '1 and 2', args: [1, 2], expected: 1.5 },
    ],
  },
  {
    id: 'dbg-4',
    modeLevel: 4,
    title: 'Swapped If/Else Branches & Operator',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Operators & Conditions',
    bugType: 'Logical Condition Error',
    symptom: 'Logic Error: `canVote(20)` returns `"NO"` and `canVote(18)` returns `"NO"`.',
    problemStatement:
      'Fix `canVote(int age)` so anyone aged `18` or older returns `"YES"`, and anyone younger than `18` returns `"NO"`.',
    className: 'Solution',
    methodName: 'canVote',
    returnType: 'String',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static String canVote(int age) {
    if (age > 18) {
      return "NO";
    } else {
      return "YES";
    }
  }
}`,
    hints: [
      'Check both the boundary (`18` should be eligible) and the two return strings.',
      '`age > 18` misses age `18` itself, and `"YES"` / `"NO"` are flipped.',
      'Use `if (age >= 18) { return "YES"; } else { return "NO"; }`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 25,
    testCases: [
      { id: 'd4-1', label: 'Age 18', args: [18], expected: 'YES', isExample: true },
      { id: 'd4-2', label: 'Age 17', args: [17], expected: 'NO', isExample: true },
      { id: 'd4-3', label: 'Age 25', args: [25], expected: 'YES' },
    ],
  },
  {
    id: 'dbg-5',
    modeLevel: 5,
    title: 'Dangling Semicolon After If',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Syntax & Conditions',
    bugType: 'Empty If Body Syntax Bug',
    symptom: 'Logic Error: `clampPositive(-5)` returns `-5` instead of `0` because of a stray `;`.',
    problemStatement:
      'A stray semicolon right after `if (n < 0);` makes the `if` block empty so `n = 0;` always runs—wait, here `n = 0` is skipped or runs unconditionally! Fix `clampPositive(int n)` so negative inputs return `0` and non-negative inputs return `n`.',
    className: 'Solution',
    methodName: 'clampPositive',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int clampPositive(int n) {
    if (n < 0); {
      return n;
    }
    return 0;
  }
}`,
    hints: [
      'Look closely at the end of line 3: `if (n < 0);`.',
      'Also trace what happens when `n` is negative vs positive inside the `{}` block.',
      'Remove the `;` after `if (n < 0)` and return `0` inside the `if`, `return n;` outside.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 25,
    testCases: [
      { id: 'd5-1', label: 'Negative -5', args: [-5], expected: 0, isExample: true },
      { id: 'd5-2', label: 'Positive 12', args: [12], expected: 12, isExample: true },
      { id: 'd5-3', label: 'Zero 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'dbg-6',
    modeLevel: 6,
    title: 'Off-by-One Loop Bound',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Loops',
    bugType: 'Loop Termination Error',
    symptom: 'Logic Error: `factorialIter(5)` returns `24` instead of `120`.',
    problemStatement:
      'Fix the `for` loop in `factorialIter(int n)` so it multiplies all integers from `1` through `n` inclusive.',
    className: 'Solution',
    methodName: 'factorialIter',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int factorialIter(int n) {
    int ans = 1;
    for (int i = 1; i < n; i++) {
      ans *= i;
    }
    return ans;
  }
}`,
    hints: [
      'For `n = 5`, `i < 5` only multiplies `1 * 2 * 3 * 4`.',
      'Include `n` in the loop range.',
      'Change `i < n` to `i <= n` on line 4.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 30,
    testCases: [
      { id: 'd6-1', label: '5!', args: [5], expected: 120, isExample: true },
      { id: 'd6-2', label: '1!', args: [1], expected: 1, isExample: true },
      { id: 'd6-3', label: '0!', args: [0], expected: 1 },
    ],
  },
  {
    id: 'dbg-7',
    modeLevel: 7,
    title: 'Infinite While Loop Fix',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Loops',
    bugType: 'Infinite Loop Error',
    symptom: 'Runtime: Execution time/step limit exceeded — `n` never shrinks inside `while`.',
    problemStatement:
      'The `while` loop in `countEvensUpTo(int n)` never updates its loop counter `i`, causing an infinite loop. Fix the loop so it counts even integers from `1` to `n` inclusive.',
    className: 'Solution',
    methodName: 'countEvensUpTo',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int countEvensUpTo(int n) {
    int count = 0;
    int i = 1;
    while (i <= n) {
      if (i % 2 == 0) {
        count++;
      }
    }
    return count;
  }
}`,
    hints: [
      'Notice `i` stays `1` forever inside the `while (i <= n)` block.',
      'Increment `i` at the end of every iteration (outside the `if`).',
      'Add `i++;` right before the closing brace of the `while` loop.',
    ],
    relatedTopicId: 'loops-while',
    tokenReward: 30,
    testCases: [
      { id: 'd7-1', label: 'Up to 6', args: [6], expected: 3, isExample: true },
      { id: 'd7-2', label: 'Up to 1', args: [1], expected: 0, isExample: true },
      { id: 'd7-3', label: 'Up to 10', args: [10], expected: 5 },
    ],
  },
  {
    id: 'dbg-8',
    modeLevel: 8,
    title: 'Switch Fall-Through Missing Break',
    mode: 'DEBUG',
    difficulty: 'BEGINNER',
    category: 'Conditional Statements',
    bugType: 'Switch Fall-Through Error',
    symptom: 'Logic Error: `dayType(1)` returns `"WEEKEND"` instead of `"WEEKDAY"`.',
    problemStatement:
      'Missing `break;` statements cause `switch` execution to fall into subsequent cases. Fix `dayType(int day)` so `1..5` return `"WEEKDAY"` and `6..7` return `"WEEKEND"`.',
    className: 'Solution',
    methodName: 'dayType',
    returnType: 'String',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static String dayType(int day) {
    String res = "INVALID";
    switch (day) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        res = "WEEKDAY";
      case 6:
      case 7:
        res = "WEEKEND";
      default:
        res = "INVALID";
    }
    return res;
  }
}`,
    hints: [
      'Without `break;`, Java executes the next `case` and even `default:`!',
      'Add `break;` after `res = "WEEKDAY";` and after `res = "WEEKEND";`.',
      'Adding `break;` stops fall-through so `res` keeps its matched value.',
    ],
    relatedTopicId: 'conditions-switch',
    tokenReward: 30,
    testCases: [
      { id: 'd8-1', label: 'Monday (1)', args: [1], expected: 'WEEKDAY', isExample: true },
      { id: 'd8-2', label: 'Saturday (6)', args: [6], expected: 'WEEKEND', isExample: true },
      { id: 'd8-3', label: 'Invalid (9)', args: [9], expected: 'INVALID' },
    ],
  },
  {
    id: 'dbg-9',
    modeLevel: 9,
    title: 'ArrayIndexOutOfBounds Trap',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays',
    bugType: 'ArrayIndexOutOfBoundsException',
    symptom: 'Runtime: ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4.',
    problemStatement:
      'Fix `sumArray(int[] arr)` so it sums all elements without stepping past `arr.length - 1`.',
    className: 'Solution',
    methodName: 'sumArray',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int sumArray(int[] arr) {
    int sum = 0;
    for (int i = 0; i <= arr.length; i++) {
      sum += arr[i];
    }
    return sum;
  }
}`,
    hints: [
      'An array of length 4 has indices 0, 1, 2, 3.',
      'Check the loop condition `i <= arr.length`.',
      'Change `i <= arr.length` to `i < arr.length`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 35,
    testCases: [
      { id: 'd9-1', label: '{2, 4, 6, 8}', args: [[2, 4, 6, 8]], expected: 20, isExample: true },
      { id: 'd9-2', label: 'Empty {}', args: [[]], expected: 0, isExample: true },
      { id: 'd9-3', label: '{-3, 5}', args: [[-3, 5]], expected: 2 },
    ],
  },
  {
    id: 'dbg-10',
    modeLevel: 10,
    title: 'Negative Array Minimum Bug',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays',
    bugType: 'Wrong Initial Value Error',
    symptom: 'Logic Error: `minValue({5, 9, 3})` returns `0` instead of `3`.',
    problemStatement:
      'Initializing `min = 0` breaks whenever every element in the array is positive (or when finding `max` on all negatives). Fix `minValue(int[] nums)` so it always returns the smallest element.',
    className: 'Solution',
    methodName: 'minValue',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int minValue(int[] nums) {
    int min = 0;
    for (int x : nums) {
      if (x < min) {
        min = x;
      }
    }
    return min;
  }
}`,
    hints: [
      'If all numbers in `nums` are greater than `0`, `x < 0` is never true!',
      'Initialize `min` to the first element of the array.',
      'Change `int min = 0;` to `int min = nums[0];`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 35,
    testCases: [
      { id: 'd10-1', label: '{5, 9, 3}', args: [[5, 9, 3]], expected: 3, isExample: true },
      { id: 'd10-2', label: '{-2, -8, -1}', args: [[-2, -8, -1]], expected: -8, isExample: true },
      { id: 'd10-3', label: '{42}', args: [[42]], expected: 42 },
    ],
  },
  {
    id: 'dbg-11',
    modeLevel: 11,
    title: 'String Reference Equality (==)',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    bugType: 'String == Comparison Error',
    symptom: 'Logic Error: `isAdminRole("  admin ")` returns `false` even after trimming & uppercasing.',
    problemStatement:
      'Fix `isAdminRole(String role)` so it trims whitespace, ignores case, and compares String contents properly using `.equalsIgnoreCase()` or `.equals()`.',
    className: 'Solution',
    methodName: 'isAdminRole',
    returnType: 'boolean',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static boolean isAdminRole(String role) {
    if (role == null) return false;
    String clean = role.trim().toLowerCase();
    return clean == "ADMIN";
  }
}`,
    hints: [
      'Never compare Strings with `==` in Java — and note `.toLowerCase()` vs `"ADMIN"`.',
      'Normalize `clean` with `.toUpperCase()` and use `.equals("ADMIN")`.',
      'Replace `.toLowerCase()` with `.toUpperCase()` and `clean == "ADMIN"` with `clean.equals("ADMIN")`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 40,
    testCases: [
      { id: 'd11-1', label: '"  admin "', args: ['  admin '], expected: true, isExample: true },
      { id: 'd11-2', label: '"GUEST"', args: ['GUEST'], expected: false, isExample: true },
      { id: 'd11-3', label: 'null', args: [null], expected: false },
    ],
  },
  {
    id: 'dbg-12',
    modeLevel: 12,
    title: 'StringIndexOutOfBounds on Last Char',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    bugType: 'StringIndexOutOfBoundsException',
    symptom: 'Runtime: StringIndexOutOfBoundsException when reading `s.charAt(s.length())`.',
    problemStatement:
      'Fix `lastChar(String s)` so it safely returns the last character as a 1-letter String (or `""` if `s` is empty).',
    className: 'Solution',
    methodName: 'lastChar',
    returnType: 'String',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static String lastChar(String s) {
    if (s == null || s.length() == 0) return "";
    return "" + s.charAt(s.length());
  }
}`,
    hints: [
      'Valid indices of a String of length `L` are `0` to `L - 1`.',
      'Look at `s.charAt(s.length())` on line 4.',
      'Change `s.length()` to `s.length() - 1`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 40,
    testCases: [
      { id: 'd12-1', label: '"Java"', args: ['Java'], expected: 'a', isExample: true },
      { id: 'd12-2', label: '"X"', args: ['X'], expected: 'X', isExample: true },
      { id: 'd12-3', label: 'Empty ""', args: [''], expected: '' },
    ],
  },
  {
    id: 'dbg-13',
    modeLevel: 13,
    title: 'Inverted Character Filter Bug',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Loops',
    bugType: 'Negated Condition & Loop Bound',
    symptom: 'Logic Error: `onlyLetters("a1b2c")` returns `"12"` instead of `"abc"`.',
    problemStatement:
      'Fix `onlyLetters(String s)` so it keeps only alphabetic letters (`Character.isLetter(c)`) and checks every character up to the end.',
    className: 'Solution',
    methodName: 'onlyLetters',
    returnType: 'String',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static String onlyLetters(String s) {
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < s.length() - 1; i++) {
      char c = s.charAt(i);
      if (!Character.isLetter(c)) {
        sb.append(c);
      }
    }
    return sb.toString();
  }
}`,
    hints: [
      'Two bugs: `s.length() - 1` skips the last character, and `!` negates `isLetter`.',
      'Change the loop bound to `i < s.length()`.',
      'Remove the `!` before `Character.isLetter(c)`.',
    ],
    relatedTopicId: 'strings-builder',
    tokenReward: 45,
    testCases: [
      { id: 'd13-1', label: '"a1b2c"', args: ['a1b2c'], expected: 'abc', isExample: true },
      { id: 'd13-2', label: '"99Code!"', args: ['99Code!'], expected: 'Code', isExample: true },
      { id: 'd13-3', label: '"12345"', args: ['12345'], expected: '' },
    ],
  },
  {
    id: 'dbg-14',
    modeLevel: 14,
    title: 'Recursion Missing Base Case',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Methods & Recursion',
    bugType: 'Infinite Recursion Error',
    symptom: 'Runtime: Execution step limit exceeded — `sumRange(3)` recurses into negative numbers forever.',
    problemStatement:
      'Fix the recursive `sumRange(int n)` method so it returns the sum `1 + 2 + ... + n` (and `0` if `n <= 0`).',
    className: 'Solution',
    methodName: 'sumRange',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int sumRange(int n) {
    return n + sumRange(n - 1);
  }
}`,
    hints: [
      'A recursive function must stop calling itself when it reaches a base case.',
      'What should `sumRange(0)` or `sumRange(-1)` return?',
      'Add `if (n <= 0) return 0;` at the top of `sumRange`.',
    ],
    relatedTopicId: 'methods-recursion',
    tokenReward: 45,
    testCases: [
      { id: 'd14-1', label: 'n = 5', args: [5], expected: 15, isExample: true },
      { id: 'd14-2', label: 'n = 0', args: [0], expected: 0, isExample: true },
      { id: 'd14-3', label: 'n = 10', args: [10], expected: 55 },
    ],
  },
  {
    id: 'dbg-15',
    modeLevel: 15,
    title: 'Constructor Field Shadowing',
    mode: 'DEBUG',
    difficulty: 'INTERMEDIATE',
    category: 'Classes and Objects',
    bugType: 'Variable Shadowing Error',
    symptom: 'Logic Error: `Counter(10).add(5)` returns `5` instead of `15` because `value` stays `0`.',
    problemStatement:
      'Fix the `Counter` constructor so it assigns the field `this.value` rather than shadowing the parameter.',
    className: 'Solution',
    methodName: 'runCounter',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `class Counter {
  int value;
  Counter(int value) {
    value = value;
  }
  int add(int delta) {
    return this.value + delta;
  }
}

public class Solution {
  public static int runCounter(int start, int delta) {
    Counter c = new Counter(start);
    return c.add(delta);
  }
}`,
    hints: [
      'Inside `Counter(int value)`, the parameter hides the instance field.',
      'Use the `this` keyword to refer to the object’s field.',
      'Change line 4 to `this.value = value;`.',
    ],
    relatedTopicId: 'oop-classes',
    tokenReward: 50,
    testCases: [
      { id: 'd15-1', label: '10 + 5', args: [10, 5], expected: 15, isExample: true },
      { id: 'd15-2', label: '100 + 25', args: [100, 25], expected: 125, isExample: true },
      { id: 'd15-3', label: '-5 + 5', args: [-5, 5], expected: 0 },
    ],
  },
  {
    id: 'dbg-16',
    modeLevel: 16,
    title: 'Overload vs Override Bug',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Inheritance & Polymorphism',
    bugType: 'Accidental Overloading Error',
    symptom: 'Logic Error: `TurboEngine.power()` is bypassed and base `Engine.power()` returns `10`.',
    problemStatement:
      '`TurboEngine` extends `Engine` and is meant to override `power()` to return `super.power() * 3`. Fix the method signature so polymorphism calls `TurboEngine.power()`.',
    className: 'Solution',
    methodName: 'getTurboPower',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `class Engine {
  int base;
  Engine(int base) { this.base = base; }
  int power() { return base; }
}

class TurboEngine extends Engine {
  TurboEngine(int base) { super(base); }
  int power(int multiplier) {
    return super.power() * 3;
  }
}

public class Solution {
  public static int getTurboPower(int base) {
    Engine e = new TurboEngine(base);
    return e.power();
  }
}`,
    hints: [
      'Look at `TurboEngine.power(int multiplier)` on line 9.',
      'Because it takes a parameter, it does NOT override `Engine.power()`.',
      'Change `int power(int multiplier)` to `int power()`.',
    ],
    relatedTopicId: 'oop-polymorphism',
    tokenReward: 55,
    testCases: [
      { id: 'd16-1', label: 'Base 10', args: [10], expected: 30, isExample: true },
      { id: 'd16-2', label: 'Base 7', args: [7], expected: 21, isExample: true },
      { id: 'd16-3', label: 'Base 0', args: [0], expected: 0 },
    ],
  },
  {
    id: 'dbg-17',
    modeLevel: 17,
    title: 'ArithmeticException: Divide by Zero',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Operators & Guard Clauses',
    bugType: 'ArithmeticException (/ by zero)',
    symptom: 'Runtime: ArithmeticException: / by zero when all items are filtered out.',
    problemStatement:
      'Fix `averagePositive(int[] nums)` so it averages only numbers `> 0`, and safely returns `0` if no positive numbers exist.',
    className: 'Solution',
    methodName: 'averagePositive',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int averagePositive(int[] nums) {
    int sum = 0;
    int count = 0;
    for (int n : nums) {
      if (n > 0) {
        sum += n;
        count++;
      }
    }
    return sum / count;
  }
}`,
    hints: [
      'What happens on line 11 when `nums` has no positive integers?',
      '`count` remains `0`, causing `sum / 0`.',
      'Add `if (count == 0) return 0;` right before `return sum / count;`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 55,
    testCases: [
      { id: 'd17-1', label: '{-5, 10, 20}', args: [[-5, 10, 20]], expected: 15, isExample: true },
      { id: 'd17-2', label: '{-1, 0, -4}', args: [[-1, 0, -4]], expected: 0, isExample: true },
      { id: 'd17-3', label: 'Empty {}', args: [[]], expected: 0 },
    ],
  },
  {
    id: 'dbg-18',
    modeLevel: 18,
    title: 'Try-Catch Outside Loop Bug',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Exception Handling',
    bugType: 'Try-Catch Scope Error',
    symptom: 'Logic Error: `parseAndSum({"10", "bad", "5"})` returns `10` instead of `15`.',
    problemStatement:
      'Putting `try/catch` around the entire `for` loop aborts all remaining elements on the first bad string. Move `try/catch` inside the loop so invalid strings are skipped.',
    className: 'Solution',
    methodName: 'parseAndSum',
    returnType: 'int',
    paramTypes: ['String[]'],
    starterCode: `public class Solution {
  public static int parseAndSum(String[] tokens) {
    int sum = 0;
    try {
      for (String t : tokens) {
        sum += Integer.parseInt(t);
      }
    } catch (Exception e) {
      return sum;
    }
    return sum;
  }
}`,
    hints: [
      'When `"bad"` throws an exception, execution jumps out of the `for` loop to `catch`.',
      'Each token needs its own exception handling.',
      'Place `try { sum += Integer.parseInt(t); } catch (Exception e) { }` inside the `for` loop.',
    ],
    relatedTopicId: 'exceptions-try-catch',
    tokenReward: 60,
    testCases: [
      { id: 'd18-1', label: '{"10", "bad", "5"}', args: [['10', 'bad', '5']], expected: 15, isExample: true },
      { id: 'd18-2', label: '{"x", "20", "y", "30"}', args: [['x', '20', 'y', '30']], expected: 50, isExample: true },
      { id: 'd18-3', label: '{"a", "b"}', args: [['a', 'b']], expected: 0 },
    ],
  },
  {
    id: 'dbg-19',
    modeLevel: 19,
    title: 'HashMap Null Return Bug',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Collections (HashMap)',
    bugType: 'NullPointerException / Uninitialized Key',
    symptom: 'Runtime: `map.get(w) + 1` fails when `w` is not yet present in the HashMap.',
    problemStatement:
      'Fix `maxFrequency(String[] words)` so it safely counts occurrences of every word using `getOrDefault` and returns the highest frequency.',
    className: 'Solution',
    methodName: 'maxFrequency',
    returnType: 'int',
    paramTypes: ['String[]'],
    starterCode: `import java.util.HashMap;

public class Solution {
  public static int maxFrequency(String[] words) {
    HashMap<String, Integer> map = new HashMap<>();
    int best = 0;
    for (String w : words) {
      int next = map.get(w) + 1;
      map.put(w, next);
      if (next > best) best = next;
    }
    return best;
  }
}`,
    hints: [
      '`map.get(w)` returns `null` the first time `w` is seen.',
      'Use `map.getOrDefault(w, 0)` so unseen keys start at `0`.',
      'Change `map.get(w) + 1` to `map.getOrDefault(w, 0) + 1`.',
    ],
    relatedTopicId: 'collections-hashmap',
    tokenReward: 60,
    testCases: [
      { id: 'd19-1', label: '{"a", "b", "a", "a"}', args: [['a', 'b', 'a', 'a']], expected: 3, isExample: true },
      { id: 'd19-2', label: 'Empty {}', args: [[]], expected: 0, isExample: true },
      { id: 'd19-3', label: '{"x", "y"}', args: [['x', 'y']], expected: 1 },
    ],
  },
  {
    id: 'dbg-20',
    modeLevel: 20,
    title: 'Missing Final Validation Check',
    mode: 'DEBUG',
    difficulty: 'ADVANCED',
    category: 'Algorithms & Strings',
    bugType: 'Inverted Counter & Final Check Error',
    symptom: 'Logic Error: `isBalanced("((")` returns `true` and `isBalanced("()")` returns `false`.',
    problemStatement:
      'Fix both bugs in `isBalanced(String s)`: `(` should increment `bal`, `)` should decrement `bal`, and the final return must verify `bal == 0`.',
    className: 'Solution',
    methodName: 'isBalanced',
    returnType: 'boolean',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static boolean isBalanced(String s) {
    int bal = 0;
    for (int i = 0; i < s.length(); i++) {
      char c = s.charAt(i);
      if (c == '(') bal--;
      else if (c == ')') bal++;
      if (bal < 0) return false;
    }
    return true;
  }
}`,
    hints: [
      'Opening `(` increases nesting depth (`bal++`), closing `)` decreases it (`bal--`).',
      'If `((` never gets closed, `bal` stays `2` at the end.',
      'Swap `bal++` / `bal--` and change `return true;` to `return bal == 0;`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 70,
    testCases: [
      { id: 'd20-1', label: '"(()())"', args: ['(()())'], expected: true, isExample: true },
      { id: 'd20-2', label: '"(("', args: ['(('], expected: false, isExample: true },
      { id: 'd20-3', label: '")("', args: [')('], expected: false },
    ],
  },
  ...EXTRA_DEBUG_CHALLENGES,
];

export const WRITE_CODE_CHALLENGES: JavaChallengeDef[] = [
  {
    id: 'wrt-1',
    modeLevel: 1,
    title: 'Add Two Numbers',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Basics & Arithmetic',
    constraints: ['-10^4 <= a, b <= 10^4'],
    problemStatement:
      'Write a Java method `sumTwo(int a, int b)` that takes two integers `a` and `b` and returns their sum.',
    className: 'Solution',
    methodName: 'sumTwo',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int sumTwo(int a, int b) {
    // Return the sum of a and b
    return 0;
  }
}`,
    hints: [
      'Use the `+` operator to add `a` and `b`.',
      'You can write this in a single line inside the method.',
      'Replace `return 0;` with `return a + b;`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 15,
    testCases: [
      { id: 'w1-1', label: 'a = 3, b = 5', args: [3, 5], expected: 8, isExample: true },
      { id: 'w1-2', label: 'a = -2, b = 7', args: [-2, 7], expected: 5, isExample: true },
      { id: 'w1-3', label: 'a = 0, b = 0', args: [0, 0], expected: 0 },
    ],
  },
  {
    id: 'wrt-2',
    modeLevel: 2,
    title: 'Even or Odd Checker',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Operators & Modulo',
    constraints: ['-10^6 <= n <= 10^6'],
    problemStatement:
      'Given an integer `n`, return `true` if `n` is an even number, or `false` if `n` is odd.',
    className: 'Solution',
    methodName: 'isEven',
    returnType: 'boolean',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static boolean isEven(int n) {
    // Return true if n is divisible by 2
    return false;
  }
}`,
    hints: [
      'Use the remainder (modulo) operator `%` with `2`.',
      'An integer is even whenever `n % 2 == 0`.',
      'Return `n % 2 == 0;`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 15,
    testCases: [
      { id: 'w2-1', label: 'n = 8', args: [8], expected: true, isExample: true },
      { id: 'w2-2', label: 'n = 7', args: [7], expected: false, isExample: true },
      { id: 'w2-3', label: 'n = 0', args: [0], expected: true },
      { id: 'w2-4', label: 'n = -4', args: [-4], expected: true },
    ],
  },
  {
    id: 'wrt-3',
    modeLevel: 3,
    title: 'Larger of Two Numbers',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Conditions',
    constraints: ['-10^6 <= a, b <= 10^6'],
    problemStatement:
      'Given two integers `a` and `b`, return the larger value between `a` and `b`. If they are equal, return either one.',
    className: 'Solution',
    methodName: 'maxOfTwo',
    returnType: 'int',
    paramTypes: ['int', 'int'],
    starterCode: `public class Solution {
  public static int maxOfTwo(int a, int b) {
    // Return the bigger of a and b
    return 0;
  }
}`,
    hints: [
      'Compare `a` and `b` using `if (a >= b)`.',
      'Return `a` in the `if` branch, and `b` in the `else` branch.',
      'Or simply use `return Math.max(a, b);`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 20,
    testCases: [
      { id: 'w3-1', label: 'a = 12, b = 4', args: [12, 4], expected: 12, isExample: true },
      { id: 'w3-2', label: 'a = -5, b = -2', args: [-5, -2], expected: -2, isExample: true },
      { id: 'w3-3', label: 'a = 9, b = 9', args: [9, 9], expected: 9 },
    ],
  },
  {
    id: 'wrt-4',
    modeLevel: 4,
    title: 'Positive, Negative, or Zero',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Conditions',
    constraints: ['-10^6 <= n <= 10^6'],
    problemStatement:
      'Given an integer `n`, return `"POSITIVE"` if `n > 0`, `"NEGATIVE"` if `n < 0`, or `"ZERO"` if `n == 0`.',
    className: 'Solution',
    methodName: 'signLabel',
    returnType: 'String',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static String signLabel(int n) {
    // Return "POSITIVE", "NEGATIVE", or "ZERO"
    return "";
  }
}`,
    hints: [
      'Use an `if / else if / else` chain.',
      'First check `if (n > 0) return "POSITIVE";`.',
      'Next check `else if (n < 0) return "NEGATIVE";`, otherwise `return "ZERO";`.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 20,
    testCases: [
      { id: 'w4-1', label: 'n = 15', args: [15], expected: 'POSITIVE', isExample: true },
      { id: 'w4-2', label: 'n = -3', args: [-3], expected: 'NEGATIVE', isExample: true },
      { id: 'w4-3', label: 'n = 0', args: [0], expected: 'ZERO' },
    ],
  },
  {
    id: 'wrt-5',
    modeLevel: 5,
    title: 'Sum from 1 to N',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Loops',
    constraints: ['1 <= n <= 10^4'],
    problemStatement:
      'Given a positive integer `n`, calculate and return the sum of all integers from `1` up to `n` inclusive (`1 + 2 + ... + n`).',
    className: 'Solution',
    methodName: 'sumToN',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int sumToN(int n) {
    // Compute 1 + 2 + ... + n
    return 0;
  }
}`,
    hints: [
      'Initialize `int sum = 0;`.',
      'Write a loop `for (int i = 1; i <= n; i++)` and add `sum += i;`.',
      'Return `sum` after the loop finishes.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 25,
    testCases: [
      { id: 'w5-1', label: 'n = 5', args: [5], expected: 15, isExample: true },
      { id: 'w5-2', label: 'n = 1', args: [1], expected: 1, isExample: true },
      { id: 'w5-3', label: 'n = 10', args: [10], expected: 55 },
    ],
  },
  {
    id: 'wrt-6',
    modeLevel: 6,
    title: 'Reverse a String',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Strings',
    constraints: ['0 <= s.length() <= 1000'],
    problemStatement:
      'Given a string `s`, return a new string containing the characters of `s` in reverse order.',
    className: 'Solution',
    methodName: 'reverseString',
    returnType: 'String',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static String reverseString(String s) {
    // Return the reversed string
    return "";
  }
}`,
    hints: [
      'You can loop from `s.length() - 1` down to `0` and append `s.charAt(i)`.',
      'Or use `new StringBuilder(s).reverse().toString()`.',
      'Make sure empty string `""` returns `""`.',
    ],
    relatedTopicId: 'strings-builder',
    tokenReward: 25,
    testCases: [
      { id: 'w6-1', label: '"java"', args: ['java'], expected: 'avaj', isExample: true },
      { id: 'w6-2', label: '"escape"', args: ['escape'], expected: 'epacse', isExample: true },
      { id: 'w6-3', label: '""', args: [''], expected: '' },
    ],
  },
  {
    id: 'wrt-7',
    modeLevel: 7,
    title: 'Find Maximum in Array',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Arrays & Loops',
    constraints: ['1 <= nums.length <= 10^4'],
    problemStatement:
      'Given a non-empty integer array `nums`, find and return the largest element in the array.',
    className: 'Solution',
    methodName: 'findMax',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int findMax(int[] nums) {
    // Find and return the largest integer in nums
    return 0;
  }
}`,
    hints: [
      'Initialize `int best = nums[0];` so negative numbers work properly too.',
      'Loop over each `x` in `nums` and check `if (x > best) best = x;`.',
      'Return `best` after the loop.',
    ],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 25,
    testCases: [
      { id: 'w7-1', label: '{3, 9, 2, 7}', args: [[3, 9, 2, 7]], expected: 9, isExample: true },
      { id: 'w7-2', label: '{-10, -3, -25}', args: [[-10, -3, -25]], expected: -3, isExample: true },
      { id: 'w7-3', label: '{42}', args: [[42]], expected: 42 },
    ],
  },
  {
    id: 'wrt-8',
    modeLevel: 8,
    title: 'Count Vowels in String',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Strings & Loops',
    constraints: ['0 <= s.length() <= 1000'],
    problemStatement:
      'Given a string `s`, return the total number of vowels (`a`, `e`, `i`, `o`, `u`, uppercase or lowercase) in `s`.',
    className: 'Solution',
    methodName: 'countVowels',
    returnType: 'int',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static int countVowels(String s) {
    // Count a, e, i, o, u (upper or lower case)
    return 0;
  }
}`,
    hints: [
      'Convert `s = s.toLowerCase();` first to simplify checking.',
      'Loop through each character `c = s.charAt(i)`.',
      'Increment `count` if `"aeiou".indexOf(c) >= 0` (or check `c == \'a\' || c == \'e\' ...`).',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 30,
    testCases: [
      { id: 'w8-1', label: '"CodeScape"', args: ['CodeScape'], expected: 4, isExample: true },
      { id: 'w8-2', label: '"AEIOU"', args: ['AEIOU'], expected: 5, isExample: true },
      { id: 'w8-3', label: '"xyz"', args: ['xyz'], expected: 0 },
    ],
  },
  {
    id: 'wrt-9',
    modeLevel: 9,
    title: 'Sum of Even Numbers',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Arrays & Loops',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement:
      'Given an integer array `nums`, return the sum of all even integers in the array.',
    className: 'Solution',
    methodName: 'sumEven',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int sumEven(int[] nums) {
    // Return the sum of all even elements
    return 0;
  }
}`,
    hints: [
      'Iterate over each element `x` in `nums`.',
      'An integer `x` is even when `x % 2 == 0`.',
      'Accumulate matching values into `sum` and return `sum`.',
    ],
    relatedTopicId: 'arrays-enhanced-for',
    tokenReward: 30,
    testCases: [
      { id: 'w9-1', label: '{1, 2, 3, 4, 6}', args: [[1, 2, 3, 4, 6]], expected: 12, isExample: true },
      { id: 'w9-2', label: '{1, 3, 5}', args: [[1, 3, 5]], expected: 0, isExample: true },
      { id: 'w9-3', label: '{-2, 0, 8}', args: [[-2, 0, 8]], expected: 6 },
    ],
  },
  {
    id: 'wrt-10',
    modeLevel: 10,
    title: 'FizzBuzz Classifier',
    mode: 'WRITE_CODE',
    difficulty: 'BEGINNER',
    category: 'Conditions & Modulo',
    constraints: ['1 <= n <= 10^5'],
    problemStatement:
      'Given an integer `n`, return `"FizzBuzz"` if `n` is divisible by both 3 and 5, `"Fizz"` if divisible by 3 only, `"Buzz"` if divisible by 5 only, or `String.valueOf(n)` otherwise.',
    className: 'Solution',
    methodName: 'fizzBuzzLabel',
    returnType: 'String',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static String fizzBuzzLabel(int n) {
    // Write your solution here
    return "";
  }
}`,
    hints: [
      'Check divisibility by BOTH 3 and 5 (`n % 15 == 0`) first!',
      'Then check `n % 3 == 0` and `n % 5 == 0`.',
      'Return `String.valueOf(n)` in the `else` branch.',
    ],
    relatedTopicId: 'conditions-if-else',
    tokenReward: 30,
    testCases: [
      { id: 'w10-1', label: 'n = 15', args: [15], expected: 'FizzBuzz', isExample: true },
      { id: 'w10-2', label: 'n = 9', args: [9], expected: 'Fizz', isExample: true },
      { id: 'w10-3', label: 'n = 10', args: [10], expected: 'Buzz' },
      { id: 'w10-4', label: 'n = 7', args: [7], expected: '7' },
    ],
  },
  {
    id: 'wrt-11',
    modeLevel: 11,
    title: 'Count Digits of Integer',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Loops & Math',
    constraints: ['-10^9 <= n <= 10^9'],
    problemStatement:
      'Given an integer `n` (which may be `0` or negative), return the number of digits in `n`. For example, `0` has `1` digit and `-405` has `3` digits.',
    className: 'Solution',
    methodName: 'countDigits',
    returnType: 'int',
    paramTypes: ['int'],
    starterCode: `public class Solution {
  public static int countDigits(int n) {
    // Return number of digits in n
    return 0;
  }
}`,
    hints: [
      'Handle `n == 0` as a special case returning `1`, or use a `do-while` loop.',
      'Use `Math.abs(n)` if `n` is negative.',
      'Repeatedly divide `n /= 10` and increment `count` until `n == 0`.',
    ],
    relatedTopicId: 'loops-while',
    tokenReward: 35,
    testCases: [
      { id: 'w11-1', label: 'n = 9075', args: [9075], expected: 4, isExample: true },
      { id: 'w11-2', label: 'n = 0', args: [0], expected: 1, isExample: true },
      { id: 'w11-3', label: 'n = -405', args: [-405], expected: 3 },
    ],
  },
  {
    id: 'wrt-12',
    modeLevel: 12,
    title: 'Valid Palindrome (Alphanumeric)',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Strings',
    constraints: ['0 <= s.length() <= 10^4'],
    problemStatement:
      'Given a string `s`, return `true` if it is a palindrome after converting all letters to lowercase and removing all non-alphanumeric characters, or `false` otherwise.',
    className: 'Solution',
    methodName: 'isPalindrome',
    returnType: 'boolean',
    paramTypes: ['String'],
    starterCode: `public class Solution {
  public static boolean isPalindrome(String s) {
    // Filter alphanumeric characters and check palindrome
    return false;
  }
}`,
    hints: [
      'Build a cleaned `StringBuilder` keeping only characters where `Character.isLetterOrDigit(c)` is true.',
      'Convert the cleaned string to lowercase.',
      'Check if `cleaned.equals(new StringBuilder(cleaned).reverse().toString())`.',
    ],
    relatedTopicId: 'strings-builder',
    tokenReward: 35,
    testCases: [
      { id: 'w12-1', label: 'A man, a plan, a canal: Panama', args: ['A man, a plan, a canal: Panama'], expected: true, isExample: true },
      { id: 'w12-2', label: 'race a car', args: ['race a car'], expected: false, isExample: true },
      { id: 'w12-3', label: 'Empty spaces', args: ['   '], expected: true },
    ],
  },
  {
    id: 'wrt-13',
    modeLevel: 13,
    title: 'Two Sum Pair Exists',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & HashSet',
    constraints: ['0 <= nums.length <= 10^4'],
    problemStatement:
      'Given an array of integers `nums` and an integer `target`, return `true` if there exist two distinct indices `i != j` such that `nums[i] + nums[j] == target`.',
    className: 'Solution',
    methodName: 'twoSumExists',
    returnType: 'boolean',
    paramTypes: ['int[]', 'int'],
    starterCode: `import java.util.HashSet;

public class Solution {
  public static boolean twoSumExists(int[] nums, int target) {
    // Check if any two distinct elements sum to target
    return false;
  }
}`,
    hints: [
      'Create a `HashSet<Integer> seen = new HashSet<>();`.',
      'For each `x` in `nums`, check if `seen.contains(target - x)`.',
      'If found return `true`; otherwise call `seen.add(x)`.',
    ],
    relatedTopicId: 'collections-hashmap',
    tokenReward: 40,
    testCases: [
      { id: 'w13-1', label: '{2, 7, 11, 15}, target 9', args: [[2, 7, 11, 15], 9], expected: true, isExample: true },
      { id: 'w13-2', label: '{3, 2, 4}, target 6', args: [[3, 2, 4], 6], expected: true, isExample: true },
      { id: 'w13-3', label: '{5, 1}, target 10', args: [[5, 1], 10], expected: false },
    ],
  },
  {
    id: 'wrt-14',
    modeLevel: 14,
    title: 'Valid Anagram',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Strings & Sorting',
    constraints: ['s and t consist of lowercase English letters'],
    problemStatement:
      'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s` (contains the exact same characters with the exact same frequencies), and `false` otherwise.',
    className: 'Solution',
    methodName: 'isAnagram',
    returnType: 'boolean',
    paramTypes: ['String', 'String'],
    starterCode: `import java.util.Arrays;

public class Solution {
  public static boolean isAnagram(String s, String t) {
    // Return true if s and t are anagrams
    return false;
  }
}`,
    hints: [
      'If `s.length() != t.length()`, they cannot be anagrams—return `false` immediately.',
      'You can count frequency of `a`–`z` in an `int[26]` array.',
      'Increment `counts[s.charAt(i) - \'a\']++` and decrement `counts[t.charAt(i) - \'a\']--`, then check all counts are `0`.',
    ],
    relatedTopicId: 'strings-methods',
    tokenReward: 40,
    testCases: [
      { id: 'w14-1', label: 'anagram / nagaram', args: ['anagram', 'nagaram'], expected: true, isExample: true },
      { id: 'w14-2', label: 'rat / car', args: ['rat', 'car'], expected: false, isExample: true },
      { id: 'w14-3', label: 'ab / a', args: ['ab', 'a'], expected: false },
    ],
  },
  {
    id: 'wrt-15',
    modeLevel: 15,
    title: 'Missing Number (0 to N)',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Arrays & Math',
    constraints: ['n == nums.length', 'All numbers in nums are unique in [0, n]'],
    problemStatement:
      'Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.',
    className: 'Solution',
    methodName: 'missingNumber',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int missingNumber(int[] nums) {
    // Return the missing number in 0..n
    return 0;
  }
}`,
    hints: [
      'The expected sum of integers from `0` to `n` is `n * (n + 1) / 2`.',
      'Compute the actual sum of elements in `nums`.',
      'Return `expectedSum - actualSum`.',
    ],
    relatedTopicId: 'operators-arithmetic',
    tokenReward: 45,
    testCases: [
      { id: 'w15-1', label: '{3, 0, 1}', args: [[3, 0, 1]], expected: 2, isExample: true },
      { id: 'w15-2', label: '{0, 1}', args: [[0, 1]], expected: 2, isExample: true },
      { id: 'w15-3', label: '{9,6,4,2,3,5,7,0,1}', args: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8 },
    ],
  },
  {
    id: 'wrt-16',
    modeLevel: 16,
    title: 'Best Time to Buy & Sell Stock',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Greedy Algorithms',
    constraints: ['1 <= prices.length <= 10^5'],
    problemStatement:
      'You are given an array `prices` where `prices[i]` is the price of a stock on day `i`. Return the maximum profit you can achieve from one buy and one later sell. Return `0` if no profit is possible.',
    className: 'Solution',
    methodName: 'maxProfit',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int maxProfit(int[] prices) {
    // Track minimum price seen so far and maximum profit
    return 0;
  }
}`,
    hints: [
      'Maintain `minPrice = prices[0]` and `bestProfit = 0`.',
      'For each price `p`, update `minPrice = Math.min(minPrice, p)`.',
      'Update `bestProfit = Math.max(bestProfit, p - minPrice)` and return `bestProfit`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 50,
    testCases: [
      { id: 'w16-1', label: '{7, 1, 5, 3, 6, 4}', args: [[7, 1, 5, 3, 6, 4]], expected: 5, isExample: true },
      { id: 'w16-2', label: '{7, 6, 4, 3, 1}', args: [[7, 6, 4, 3, 1]], expected: 0, isExample: true },
      { id: 'w16-3', label: '{2, 4, 1}', args: [[2, 4, 1]], expected: 2 },
    ],
  },
  {
    id: 'wrt-17',
    modeLevel: 17,
    title: 'Binary Search Target Index',
    mode: 'WRITE_CODE',
    difficulty: 'INTERMEDIATE',
    category: 'Searching Algorithms',
    constraints: ['nums is sorted in ascending order'],
    problemStatement:
      'Given a sorted integer array `nums` and an integer `target`, write a binary search method returning the index of `target` if found, or `-1` if not present.',
    className: 'Solution',
    methodName: 'binarySearch',
    returnType: 'int',
    paramTypes: ['int[]', 'int'],
    starterCode: `public class Solution {
  public static int binarySearch(int[] nums, int target) {
    // Implement O(log n) binary search
    return -1;
  }
}`,
    hints: [
      'Maintain `int left = 0;` and `int right = nums.length - 1;`.',
      'Loop `while (left <= right)` and compute `int mid = left + (right - left) / 2;`.',
      'If `nums[mid] == target` return `mid`; if `< target`, `left = mid + 1`; else `right = mid - 1`.',
    ],
    relatedTopicId: 'loops-while',
    tokenReward: 55,
    testCases: [
      { id: 'w17-1', label: '{-1,0,3,5,9,12}, target 9', args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4, isExample: true },
      { id: 'w17-2', label: '{-1,0,3,5,9,12}, target 2', args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1, isExample: true },
      { id: 'w17-3', label: '{5}, target 5', args: [[5], 5], expected: 0 },
    ],
  },
  {
    id: 'wrt-18',
    modeLevel: 18,
    title: 'Maximum Subarray (Kadane)',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Dynamic Programming / Greedy',
    constraints: ['1 <= nums.length <= 10^5', 'Elements may be negative'],
    problemStatement:
      'Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.',
    className: 'Solution',
    methodName: 'maxSubArray',
    returnType: 'int',
    paramTypes: ['int[]'],
    starterCode: `public class Solution {
  public static int maxSubArray(int[] nums) {
    // Implement Kadane's algorithm
    return 0;
  }
}`,
    hints: [
      'Start `cur = nums[0]` and `best = nums[0]`.',
      'At each index `i >= 1`, either extend the current subarray (`cur + nums[i]`) or start fresh (`nums[i]`).',
      'Set `cur = Math.max(nums[i], cur + nums[i]);` and `best = Math.max(best, cur);`.',
    ],
    relatedTopicId: 'loops-for',
    tokenReward: 60,
    testCases: [
      { id: 'w18-1', label: '{-2,1,-3,4,-1,2,1,-5,4}', args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, isExample: true },
      { id: 'w18-2', label: '{-5, -2, -9}', args: [[-5, -2, -9]], expected: -2, isExample: true },
      { id: 'w18-3', label: '{5, 4, -1, 7, 8}', args: [[5, 4, -1, 7, 8]], expected: 23 },
    ],
  },
  {
    id: 'wrt-19',
    modeLevel: 19,
    title: 'Valid Brackets ()[]{}',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Stacks & Strings',
    constraints: ['s consists only of ()[]{}'],
    problemStatement:
      'Given a string `s` containing `(`, `)`, `{`, `}`, `[`, and `]`, determine if the input string has properly matched and nested brackets.',
    className: 'Solution',
    methodName: 'isValidBrackets',
    returnType: 'boolean',
    paramTypes: ['String'],
    starterCode: `import java.util.ArrayList;

public class Solution {
  public static boolean isValidBrackets(String s) {
    // Use an ArrayList as a stack of expected closing brackets
    return false;
  }
}`,
    hints: [
      'Use `ArrayList<Character> stack = new ArrayList<>();` (or push expected closing brackets onto it).',
      'When seeing `(`, `{`, `[`, push `)`, `}`, `]` onto `stack`.',
      'When seeing a closing bracket, check `stack.isEmpty()` and pop `stack.remove(stack.size() - 1)` to verify it matches. Return `stack.isEmpty()` at the end.',
    ],
    relatedTopicId: 'collections-arraylist',
    tokenReward: 65,
    testCases: [
      { id: 'w19-1', label: '"()[]{}"', args: ['()[]{}'], expected: true, isExample: true },
      { id: 'w19-2', label: '"([)]"', args: ['([)]'], expected: false, isExample: true },
      { id: 'w19-3', label: '"{[]}"', args: ['{[]}'], expected: true },
      { id: 'w19-4', label: '"("', args: ['('], expected: false },
    ],
  },
  {
    id: 'wrt-20',
    modeLevel: 20,
    title: 'Merge Two Sorted Arrays',
    mode: 'WRITE_CODE',
    difficulty: 'ADVANCED',
    category: 'Two Pointers & Algorithms',
    constraints: ['a and b are sorted in ascending order'],
    problemStatement:
      'Given two sorted integer arrays `a` and `b`, merge them into a single sorted `int[]` array and return it.',
    className: 'Solution',
    methodName: 'mergeSorted',
    returnType: 'int[]',
    paramTypes: ['int[]', 'int[]'],
    starterCode: `public class Solution {
  public static int[] mergeSorted(int[] a, int[] b) {
    // Merge sorted arrays a and b in O(n + m)
    return new int[0];
  }
}`,
    hints: [
      'Allocate `int[] res = new int[a.length + b.length];`.',
      'Use two pointers `i = 0` (for `a`), `j = 0` (for `b`), and `k = 0` (for `res`).',
      'While `i < a.length && j < b.length`, pick the smaller element; then copy remaining elements from `a` and `b`.',
    ],
    relatedTopicId: 'arrays-1d',
    tokenReward: 75,
    testCases: [
      { id: 'w20-1', label: '{1,3,5} + {2,4,6}', args: [[1, 3, 5], [2, 4, 6]], expected: [1, 2, 3, 4, 5, 6], isExample: true },
      { id: 'w20-2', label: '{} + {1,2}', args: [[], [1, 2]], expected: [1, 2], isExample: true },
      { id: 'w20-3', label: '{-5, 0} + {-3, 4}', args: [[-5, 0], [-3, 4]], expected: [-5, -3, 0, 4] },
    ],
  },
  ...EXTRA_WRITE_CODE_CHALLENGES,
];
