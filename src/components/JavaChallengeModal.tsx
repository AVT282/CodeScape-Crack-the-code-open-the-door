import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bug,
  CheckCircle2,
  Code2,
  Loader2,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  TerminalSquare,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ExecutionResponse,
  JavaChallengeDef,
  LevelProgressState,
  ModeProgressState,
  PlayerProfile,
  SubmissionResponse,
} from '../types.ts';
import { InsightLightbulbIcon, TokenCoinIcon } from './CartoonIcons.tsx';
import { soundFX } from '../utils/sound.ts';

interface JavaChallengeModalProps {
  challenge: JavaChallengeDef;
  levelProgress?: LevelProgressState;
  modeProgress?: ModeProgressState;
  player: PlayerProfile;
  discoveredClues?: Array<{ title: string; text: string }>;
  submitLabel?: string;
  onClose: () => void;
  onOpenSyntaxLibrary: (topicId: string) => void;
  onUseInsight: () => Promise<{ success: boolean; error?: string }>;
  onBuyInsights: (pack: 'SINGLE' | 'BUNDLE') => Promise<{ success: boolean; error?: string }>;
  onSolved: (submission: SubmissionResponse) => void;
  elapsedSeconds: number;
}

const JAVA_KEYWORDS = new Set([
  'public', 'private', 'protected', 'static', 'final', 'class', 'extends', 'implements',
  'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
  'continue', 'new', 'try', 'catch', 'finally', 'throw', 'import', 'void', 'true', 'false', 'null', 'this', 'super',
]);

const JAVA_TYPES = new Set([
  'int', 'double', 'float', 'long', 'boolean', 'char', 'String', 'StringBuilder',
  'ArrayList', 'HashMap', 'HashSet', 'Arrays', 'Collections', 'Integer', 'Character', 'Math', 'System', 'Exception',
]);

function highlightJavaLine(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\/\/.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const tok = match[0];
    if (tok.startsWith('//')) {
      nodes.push(
        <span key={key++} className="text-[#6B7280] italic">
          {tok}
        </span>
      );
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      nodes.push(
        <span key={key++} className="text-[#A7F3D0]">
          {tok}
        </span>
      );
    } else if (/^\d/.test(tok)) {
      nodes.push(
        <span key={key++} className="text-[#FDBA74]">
          {tok}
        </span>
      );
    } else if (JAVA_KEYWORDS.has(tok)) {
      nodes.push(
        <span key={key++} className="text-[#7DD3FC] font-semibold">
          {tok}
        </span>
      );
    } else if (JAVA_TYPES.has(tok)) {
      nodes.push(
        <span key={key++} className="text-[#FDE047]">
          {tok}
        </span>
      );
    } else {
      nodes.push(tok);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  if (nodes.length === 0) {
    nodes.push('\u00A0');
  }
  return nodes;
}

export const JavaChallengeModal: React.FC<JavaChallengeModalProps> = ({
  challenge,
  levelProgress,
  modeProgress,
  player,
  discoveredClues = [],
  submitLabel,
  onClose,
  onOpenSyntaxLibrary,
  onUseInsight,
  onBuyInsights,
  onSolved,
  elapsedSeconds,
}) => {
  const [code, setCode] = useState(challenge.starterCode);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [execResult, setExecResult] = useState<ExecutionResponse | null>(null);
  const [hintError, setHintError] = useState<string | null>(null);
  const [hintLoading, setHintLoading] = useState(false);
  const [showBuyInsights, setShowBuyInsights] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const highlightRef = useRef<HTMLPreElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    setCode(challenge.starterCode);
    setExecResult(null);
    setStatusMessage(null);
    setHintError(null);
  }, [challenge.id, challenge.starterCode]);

  const lines = useMemo(() => code.split('\n'), [code]);
  const errorLines = useMemo(() => {
    const map = new Map<number, string>();
    execResult?.compileErrors.forEach((e) => {
      if (!map.has(e.line)) map.set(e.line, e.message);
    });
    return map;
  }, [execResult]);

  const syncScroll = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = ta.scrollTop;
      highlightRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  useEffect(() => {
    const id = requestAnimationFrame(syncScroll);
    return () => cancelAnimationFrame(id);
  }, [code]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const nextCode = code.slice(0, start) + '  ' + code.slice(end);
      setCode(nextCode);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  };

  const isModeStandalone = challenge.modeLevel != null;
  const isDebug = challenge.mode === 'DEBUG';

  const handleRun = async () => {
    soundFX.playClick();
    setRunning(true);
    setStatusMessage(null);
    try {
      const url = isModeStandalone ? `/api/modes/${challenge.mode}/execute` : '/api/execute';
      const payload = isModeStandalone
        ? { challengeId: challenge.id, code }
        : { levelId: challenge.levelId, code };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ExecutionResponse;
      setExecResult(data);
      if (data.compiled && data.allPassed) {
        soundFX.playTestPass();
        setStatusMessage(
          isDebug
            ? 'Bug repaired — all test cases passed! Click Submit Fix to claim your reward.'
            : 'All test cases passed! Click Submit to complete this challenge.'
        );
      } else if (!data.compiled || !data.allPassed) {
        soundFX.playError();
      }
    } catch {
      soundFX.playError();
      setStatusMessage('Network error while executing code.');
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    soundFX.playClick();
    setSubmitting(true);
    setStatusMessage(null);
    try {
      const url = isModeStandalone ? `/api/modes/${challenge.mode}/submit` : '/api/submit';
      const payload = isModeStandalone
        ? { challengeId: challenge.id, code }
        : { levelId: challenge.levelId, code, timeTakenSec: elapsedSeconds };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as SubmissionResponse;
      setExecResult(data);
      if (data.compiled && data.allPassed) {
        soundFX.playTestPass();
        onSolved(data);
      } else {
        soundFX.playError();
        setStatusMessage(
          data.compiled
            ? 'Not all test cases passed yet. Review the failing test cases below.'
            : 'Compilation failed. Fix the highlighted Java error(s) first.'
        );
      }
    } catch {
      soundFX.playError();
      setStatusMessage('Failed to reach submission server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    soundFX.playClick();
    setCode(challenge.starterCode);
    setExecResult(null);
    setStatusMessage('Starter code restored.');
  };

  const handleRevealHint = async () => {
    soundFX.playClick();
    setHintError(null);
    setHintLoading(true);
    try {
      const res = await onUseInsight();
      if (!res.success) {
        setHintError(res.error ?? 'Could not reveal Insight.');
        if (player.insights <= 0) {
          setShowBuyInsights(true);
        }
      } else {
        soundFX.playClueFound();
      }
    } finally {
      setHintLoading(false);
    }
  };

  const handleBuy = async (pack: 'SINGLE' | 'BUNDLE') => {
    soundFX.playClick();
    setHintError(null);
    const res = await onBuyInsights(pack);
    if (!res.success) {
      setHintError(res.error ?? 'Not enough Tokens.');
      soundFX.playError();
    } else {
      soundFX.playClueFound();
      setShowBuyInsights(false);
    }
  };

  const revealedIndices = modeProgress?.revealedHints ?? levelProgress?.revealedHints ?? [];
  const exampleTests = challenge.testCases.filter((t) => t.isExample);

  return (
    <div className="fixed inset-0 z-40 bg-black/65 flex items-center justify-center p-2 sm:p-4 overscroll-contain">
      <div className="comic-card bg-[#F7F1E5] rounded-2xl w-full max-w-6xl h-[94vh] max-h-[94vh] flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div
          className={`shrink-0 border-b-[3px] border-[#1E1B18] px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-3 ${
            isDebug ? 'bg-[#FEE2E2]' : isModeStandalone ? 'bg-[#E0F2FE]' : 'bg-[#FEF3C7]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl border-2 border-[#1E1B18] flex items-center justify-center shrink-0 ${
                isDebug ? 'bg-[#FCA5A5] text-[#7F1D1D]' : 'bg-[#5CE1E6] text-[#1E1B18]'
              }`}
            >
              {isDebug ? <Bug className="w-5 h-5" /> : <Code2 className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <div className={`text-xs font-bold ${isDebug ? 'text-[#991B1B]' : 'text-[#0369A1]'}`}>
                {isDebug ? 'Glitch Hunt Workbench' : isModeStandalone ? 'Code Chamber Console' : 'Algorithm Challenge'}
                {challenge.modeLevel != null ? ` · Level ${challenge.modeLevel}` : ''} · {challenge.difficulty} · {challenge.category}
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#1E1B18] truncate">{challenge.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenSyntaxLibrary(challenge.relatedTopicId);
              }}
              className="comic-btn bg-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-[#0284C7]" />
              <span>Codepedia</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setShowBuyInsights((s) => !s);
              }}
              className="comic-btn bg-[#FFFBEB] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
              title="Remaining Insights"
            >
              <InsightLightbulbIcon className="w-4 h-4" />
              <span className="tabular-nums">{player.insights} Insights</span>
            </button>

            <div className="bg-white border-2 border-[#1E1B18] px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
              <TokenCoinIcon className="w-4 h-4" />
              <span className="tabular-nums">{player.tokens}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              className="comic-btn bg-[#FCA5A5] p-1.5 rounded-xl"
              aria-label="Close terminal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Workspace Split */}
        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto overscroll-contain md:grid md:grid-cols-12 md:grid-rows-[minmax(0,1fr)] md:overflow-hidden">
          {/* Left Column: Problem / Bug Symptom / Constraints / Examples / Insights */}
          <div className="shrink-0 md:shrink md:col-span-5 md:min-h-0 border-b-[3px] md:border-b-0 md:border-r-[3px] border-[#1E1B18] md:overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4 bg-[#FFFDF8]">
            {isDebug && (challenge.bugType || challenge.symptom) && (
              <div className="bg-[#FEF2F2] border-2 border-[#DC2626] rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#991B1B]">
                  <TerminalSquare className="w-4 h-4 shrink-0" />
                  <span>Error Diagnostic{challenge.bugType ? ` · ${challenge.bugType}` : ''}</span>
                </div>
                {challenge.symptom && (
                  <p className="text-xs font-mono text-[#7F1D1D] leading-relaxed bg-white/80 border border-[#FCA5A5] rounded-lg px-2.5 py-2">
                    {challenge.symptom}
                  </p>
                )}
              </div>
            )}

            <div>
              <h3 className="text-sm font-bold text-[#1E1B18] mb-1.5">
                {isDebug ? 'Repair Task' : 'Problem Statement'}
              </h3>
              <p className="text-sm text-[#3F3A34] leading-relaxed">{challenge.problemStatement}</p>
            </div>

            {!isDebug && challenge.constraints && challenge.constraints.length > 0 && (
              <div className="bg-[#F0F9FF] border-2 border-[#1E1B18] rounded-xl p-3.5 space-y-1.5">
                <div className="text-xs font-bold text-[#0369A1]">Constraints</div>
                <ul className="space-y-1 text-xs font-mono text-[#1E293B]">
                  {challenge.constraints.map((c, idx) => (
                    <li key={idx}>• {c}</li>
                  ))}
                </ul>
              </div>
            )}

            {discoveredClues.length > 0 && (
              <div className="bg-[#FEF9C3] border-2 border-[#1E1B18] rounded-xl p-3.5 space-y-2">
                <div className="text-xs font-bold text-[#854D0E]">Discovered Room Evidence</div>
                {discoveredClues.map((clue, idx) => (
                  <div key={idx} className="text-xs text-[#422006]">
                    <span className="font-bold">{clue.title}:</span> {clue.text}
                  </div>
                ))}
              </div>
            )}

            {/* Input / Output Examples */}
            <div>
              <h3 className="text-sm font-bold text-[#1E1B18] mb-2">Examples</h3>
              <div className="space-y-2">
                {exampleTests.map((tc) => (
                  <div
                    key={tc.id}
                    className="bg-[#F3EFE6] border-2 border-[#1E1B18] rounded-xl px-3.5 py-2.5 text-xs font-mono"
                  >
                    <div className="font-sans font-bold text-[#57534E] mb-1">{tc.label}</div>
                    <div>
                      <span className="text-[#0369A1] font-bold">Input:</span>{' '}
                      {tc.args.map((a) => JSON.stringify(a)).join(', ')}
                    </div>
                    <div>
                      <span className="text-[#047857] font-bold">Expected:</span>{' '}
                      {JSON.stringify(tc.expected)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* INSIGHTS Hint Panel */}
            <div className="bg-[#FFFBEB] border-[2.5px] border-[#1E1B18] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <InsightLightbulbIcon className="w-5 h-5" />
                  <h3 className="text-sm font-bold text-[#1E1B18]">
                    Insights ({revealedIndices.length}/3 Revealed)
                  </h3>
                </div>
                {revealedIndices.length < 3 && (
                  <button
                    type="button"
                    disabled={hintLoading}
                    onClick={handleRevealHint}
                    className="comic-btn bg-[#FDE047] px-3 py-1.5 rounded-lg text-xs font-bold disabled:opacity-60"
                  >
                    {hintLoading
                      ? 'Revealing...'
                      : `Use 1 Insight (${revealedIndices.length === 0 ? 'Subtle' : revealedIndices.length === 1 ? 'Guide' : 'Strong Clue'})`}
                  </button>
                )}
              </div>

              {hintError && (
                <div className="text-xs font-semibold text-[#B91C1C] bg-[#FEE2E2] border border-[#EF4444] rounded-lg px-3 py-2">
                  {hintError}
                </div>
              )}

              {showBuyInsights && (
                <div className="bg-white border-2 border-[#1E1B18] rounded-xl p-3 space-y-2">
                  <div className="text-xs font-bold text-[#1E1B18]">
                    Need More Insights? Exchange Tokens or Replay Cleared Rooms
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleBuy('SINGLE')}
                      className="comic-btn bg-[#FEF3C7] px-3 py-1.5 rounded-lg text-xs font-bold"
                    >
                      +1 Insight · 25 Tokens
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBuy('BUNDLE')}
                      className="comic-btn bg-[#5CE1E6] px-3 py-1.5 rounded-lg text-xs font-bold"
                    >
                      +3 Insights · 60 Tokens
                    </button>
                  </div>
                </div>
              )}

              {revealedIndices.length === 0 ? (
                <p className="text-xs text-[#78716C]">
                  Stuck on the puzzle? Reveal up to 3 progressive Insights—from a gentle nudge to a direct clue.
                </p>
              ) : (
                <div className="space-y-2">
                  {revealedIndices.map((idx) => (
                    <div
                      key={idx}
                      className="bg-white border-2 border-[#1E1B18] rounded-xl px-3 py-2 text-xs text-[#1E1B18]"
                    >
                      <span className="font-bold text-[#B45309]">Insight {idx + 1}:</span>{' '}
                      {challenge.hints[idx]}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Java Code Editor + Actions + Output */}
          <div className="shrink-0 md:shrink md:col-span-7 flex flex-col md:min-h-0 bg-[#161B22]">
            {/* Editor Toolbar */}
            <div className="shrink-0 bg-[#21262D] border-b-2 border-[#1E1B18] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono text-[#CBD5E1] font-semibold">
                {isDebug
                  ? `Broken ${challenge.className}.java · Inspect & Repair`
                  : `${challenge.className}.java · Java 17 Sandbox`}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="comic-btn bg-[#334155] text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  disabled={running || submitting}
                  onClick={handleRun}
                  className="comic-btn bg-[#5CE1E6] text-[#1E1B18] px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 disabled:opacity-60"
                >
                  {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isDebug ? 'Test Fix' : 'Run Code'}</span>
                </button>
                <button
                  type="button"
                  disabled={running || submitting}
                  onClick={handleSubmit}
                  className="comic-btn bg-[#10B981] text-white px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                  <span>{submitLabel ?? (isDebug ? 'Submit Fix' : 'Submit Solution')}</span>
                </button>
              </div>
            </div>

            {/* Line-Numbered Syntax-Highlighted Editor */}
            <div className="relative h-[300px] md:h-auto md:flex-1 md:min-h-[180px] flex overflow-hidden font-mono text-[13px] leading-[1.6]">
              {/* Line Number Gutter */}
              <div
                ref={gutterRef}
                className="w-11 shrink-0 bg-[#1B2028] text-[#64748B] select-none overflow-hidden pt-3 pb-10 text-right pr-2.5 border-r border-[#30363D]"
                aria-hidden="true"
              >
                {lines.map((_, idx) => {
                  const ln = idx + 1;
                  const hasErr = errorLines.has(ln);
                  return (
                    <div
                      key={ln}
                      className={`tabular-nums ${hasErr ? 'text-[#F87171] font-bold bg-[#7F1D1D]/40 -mr-2.5 pr-2.5' : ''}`}
                    >
                      {ln}
                    </div>
                  );
                })}
              </div>

              {/* Overlay container */}
              <div className="relative flex-1 min-w-0 min-h-0 overflow-hidden">
                <pre
                  ref={highlightRef}
                  aria-hidden="true"
                  className="absolute inset-0 m-0 pt-3 px-3 pb-10 overflow-hidden pointer-events-none whitespace-pre font-mono text-[13px] leading-[1.6] text-[#E2E8F0]"
                >
                  {lines.map((line, idx) => (
                    <div
                      key={idx}
                      className={errorLines.has(idx + 1) ? 'bg-[#7F1D1D]/35 -mx-3 px-3' : ''}
                    >
                      {highlightJavaLine(line)}
                    </div>
                  ))}
                </pre>
                <textarea
                  ref={textareaRef}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onScroll={syncScroll}
                  onKeyDown={handleKeyDown}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  aria-label="Java code editor"
                  className="code-input absolute inset-0 w-full h-full m-0 pt-3 px-3 pb-10 bg-transparent text-transparent caret-[#FBBF24] resize-none focus:outline-none whitespace-pre overflow-auto overscroll-contain font-mono text-[13px] leading-[1.6] selection:bg-[#38BDF8]/30"
                />
              </div>
            </div>

            {/* Output & Test Results Panel */}
            <div
              className={`shrink-0 border-t-[3px] border-[#1E1B18] bg-[#FFFDF8] overflow-y-auto overscroll-contain p-3.5 space-y-2.5 ${
                execResult || statusMessage ? 'h-44 sm:h-52' : 'max-h-24'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1E1B18]">
                  Execution Output & Test Cases
                </span>
                {execResult && (
                  <span className="text-xs font-mono font-bold text-[#57534E] tabular-nums">
                    {execResult.executionTimeMs} ms
                  </span>
                )}
              </div>

              {statusMessage && (
                <div
                  className={`text-xs font-bold px-3 py-2 rounded-xl border-2 border-[#1E1B18] ${
                    execResult?.allPassed
                      ? 'bg-[#D1FAE5] text-[#065F46]'
                      : 'bg-[#FEF3C7] text-[#92400E]'
                  }`}
                >
                  {statusMessage}
                </div>
              )}

              {!execResult ? (
                <div className="text-xs text-[#78716C] py-4 text-center">
                  Click <span className="font-bold text-[#1E1B18]">Run Code</span> to compile and test your Java code in the sandbox.
                </div>
              ) : !execResult.compiled ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#B91C1C]">
                    {execResult.securityBlocked ? (
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{execResult.securityBlocked ? 'Sandbox Security Block' : 'Compilation Error'}</span>
                  </div>
                  {execResult.compileErrors.map((err, i) => (
                    <div
                      key={i}
                      className="bg-[#FEF2F2] border-2 border-[#EF4444] rounded-xl px-3 py-2 text-xs font-mono text-[#991B1B]"
                    >
                      Line {err.line}:{err.column} — {err.message}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {execResult.stdout && (
                    <pre className="bg-[#1E242E] text-[#A7F3D0] rounded-xl px-3 py-2 text-xs font-mono overflow-x-auto">
                      {execResult.stdout}
                    </pre>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {execResult.testResults.map((tr) => (
                      <div
                        key={tr.testId}
                        className={`rounded-xl border-2 border-[#1E1B18] px-3 py-2 text-xs ${
                          tr.passed ? 'bg-[#ECFDF5]' : 'bg-[#FEF2F2]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 font-bold mb-1">
                          <span className="truncate">{tr.label}</span>
                          {tr.passed ? (
                            <span className="text-[#047857] flex items-center gap-1 shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" /> PASS
                            </span>
                          ) : (
                            <span className="text-[#B91C1C] flex items-center gap-1 shrink-0">
                              <XCircle className="w-3.5 h-3.5" /> FAIL
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[11px] text-[#3F3A34] space-y-0.5">
                          <div>In: {tr.inputDisplay}</div>
                          <div>Exp: {tr.expectedDisplay}</div>
                          <div className={tr.passed ? 'text-[#065F46]' : 'text-[#991B1B] font-bold'}>
                            Got: {tr.error ? tr.error : tr.actualDisplay}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
