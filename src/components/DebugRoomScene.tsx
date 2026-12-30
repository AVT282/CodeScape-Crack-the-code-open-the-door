import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Bug,
  Check,
  CheckCircle2,
  ChevronRight,
  KeyRound,
  Loader2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  JavaChallengeDef,
  LevelDef,
  ModeProgressState,
  PlayerProfile,
  SubmissionResponse,
} from '../types.ts';
import type { DebugRoomDef, DebugRoomObjectDef } from '../data/debugRooms.ts';
import { InsightLightbulbIcon, TokenCoinIcon } from './CartoonIcons.tsx';
import { RoomBackgroundSVG, RoomObjectSVG } from './RoomIllustration.tsx';
import { soundFX } from '../utils/sound.ts';

interface DebugRoomSceneProps {
  challenge: JavaChallengeDef;
  room: DebugRoomDef;
  modeProgress?: ModeProgressState;
  player: PlayerProfile;
  hasNextLevel: boolean;
  onBackToLevels: () => void;
  onNextLevel: () => void;
  onOpenSyntaxLibrary: (topicId?: string) => void;
  onUseInsight: (challengeId: string) => Promise<{ success: boolean; error?: string }>;
  onBuyInsights: (pack: 'SINGLE' | 'BUNDLE') => Promise<{ success: boolean; error?: string }>;
  onSolved: (submission: SubmissionResponse) => void;
}

export const DebugRoomScene: React.FC<DebugRoomSceneProps> = ({
  challenge,
  room,
  modeProgress,
  player,
  hasNextLevel,
  onBackToLevels,
  onNextLevel,
  onOpenSyntaxLibrary,
  onUseInsight,
  onBuyInsights,
  onSolved,
}) => {
  const [inspectedClueObj, setInspectedClueObj] = useState<DebugRoomObjectDef | null>(null);
  const [activeQuestionObj, setActiveQuestionObj] = useState<DebugRoomObjectDef | null>(null);
  const [discoveredClueIds, setDiscoveredClueIds] = useState<string[]>([]);

  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);
  const [doorOpen, setDoorOpen] = useState(false);
  const [solvedResult, setSolvedResult] = useState<SubmissionResponse | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [hintLoading, setHintLoading] = useState(false);
  const [hintError, setHintError] = useState<string | null>(null);
  const [showBuyInsights, setShowBuyInsights] = useState(false);

  useEffect(() => {
    setInspectedClueObj(null);
    setActiveQuestionObj(null);
    setDiscoveredClueIds([]);
    setAnswer('');
    setSubmitting(false);
    setErrorFeedback(null);
    setDoorOpen(false);
    setSolvedResult(null);
    setToast(null);
    setHintError(null);
    setShowBuyInsights(false);
  }, [challenge.id]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleObjectClick = (obj: DebugRoomObjectDef) => {
    soundFX.playClick();
    if (obj.isQuestionObject) {
      setInspectedClueObj(null);
      setErrorFeedback(null);
      setActiveQuestionObj(obj);
      return;
    }

    setToast(`Nothing secret here. Clues are unlocked using Insights!`);
  };

  const handleDoorClick = () => {
    if (doorOpen) {
      soundFX.playClick();
      return;
    }
    soundFX.playError();
    const qObj = room.objects.find((o) => o.isQuestionObject);
    setToast(
      `Door Locked! Click "${qObj?.name ?? 'the hidden note'}" in the room and fix the error to open it.`
    );
  };

  const handleSubmitFix = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!answer.trim() || submitting || doorOpen) {
      if (!answer.trim()) {
        soundFX.playError();
        setErrorFeedback('Type or select the missing character or operation first.');
      }
      return;
    }

    soundFX.playClick();
    setSubmitting(true);
    setErrorFeedback(null);

    try {
      const res = await fetch('/api/modes/DEBUG/solve-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challengeId: challenge.id, answer }),
      });
      const data = (await res.json()) as SubmissionResponse & { error?: string };
      if (!res.ok) {
        soundFX.playError();
        setErrorFeedback(data.error ?? 'Could not verify your fix.');
        return;
      }

      if (data.compiled && data.allPassed) {
        setActiveQuestionObj(null);
        setDoorOpen(true);
        soundFX.playDoorOpen();
        setToast('Fix Accepted! The exit door swings open!');
        onSolved(data);
        window.setTimeout(() => {
          setSolvedResult(data);
        }, 900);
      } else {
        soundFX.playError();
        if (!data.compiled && data.compileErrors.length > 0) {
          setErrorFeedback(`Compile Error: ${data.compileErrors[0].message}`);
        } else {
          const failed = data.testResults.find((t) => !t.passed);
          setErrorFeedback(
            failed
              ? `Wrong fix — for ${failed.label}, expected ${failed.expectedDisplay} but got ${failed.error ?? failed.actualDisplay}.`
              : 'That character or operation did not fix the error yet. Try again!'
          );
        }
      }
    } catch {
      soundFX.playError();
      setErrorFeedback('Network error while checking your fix.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevealHint = async () => {
    soundFX.playClick();
    setHintError(null);
    setHintLoading(true);
    try {
      const res = await onUseInsight(challenge.id);
      if (!res.success) {
        setHintError(res.error ?? 'Could not reveal Insight.');
        if (player.insights <= 0) setShowBuyInsights(true);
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
      soundFX.playError();
      setHintError(res.error ?? 'Not enough Tokens.');
    } else {
      soundFX.playClueFound();
      setShowBuyInsights(false);
    }
  };

  const revealedIndices = modeProgress?.revealedHints ?? [];
  const showErrorHighlight = revealedIndices.length > 0;
  const bgLevelStub = {
    id: room.roomBgId,
    palette: room.palette,
  } as LevelDef;

  return (
    <div className="min-h-screen flex flex-col bg-[#1E1B18]">
      {/* Top Debug Room HUD */}
      <header className="bg-[#FFFDF8] border-b-[3px] border-[#1E1B18] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onBackToLevels();
            }}
            className="comic-btn bg-[#F3EFE6] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Glitch Hunt</span>
          </button>
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-[#991B1B] truncate flex items-center gap-1">
              <Bug className="w-3.5 h-3.5 shrink-0" />
              <span>
                Glitch Hunt Room {room.levelNumber} · {room.environment} · {challenge.difficulty}
              </span>
            </div>
            <h1 className="text-sm sm:text-base font-bold text-[#1E1B18] truncate">
              {challenge.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onOpenSyntaxLibrary(challenge.relatedTopicId);
            }}
            className="comic-btn bg-white px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Codepedia</span>
          </button>

          <div className="bg-[#FFFBEB] border-2 border-[#1E1B18] px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 tabular-nums">
            <InsightLightbulbIcon className="w-4 h-4" />
            <span>{player.insights}</span>
          </div>

          <div className="bg-white border-2 border-[#1E1B18] px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 tabular-nums">
            <TokenCoinIcon className="w-4 h-4" />
            <span>{player.tokens}</span>
          </div>
        </div>
      </header>

      {/* Main 2D Escape Room Playfield */}
      <main className="relative flex-1 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        <div className="relative w-full max-w-6xl aspect-[16/9] min-h-[380px] rounded-2xl overflow-hidden border-[4px] border-[#1E1B18] shadow-[0_8px_0_#000] bg-[#EFE2CE]">
          {/* Unique Room Background */}
          <RoomBackgroundSVG level={bgLevelStub} />

          {/* Locked / Hinged Exit Door */}
          <div
            className="absolute z-10 flex items-center gap-2"
            style={{ left: '53%', top: '17%', width: '21%', height: '53%' }}
          >
            <button
              type="button"
              onClick={handleDoorClick}
              aria-label={doorOpen ? 'Opened exit door' : 'Locked exit door'}
              className="door-frame relative w-full h-full bg-[#111827] border-[4px] border-[#1E1B18] rounded-t-md cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#FBBF24]"
              style={{ boxShadow: `0 0 0 6px ${room.palette.doorFrame}` }}
            >
              {/* Escape Portal Light Inside Open Doorway */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 flex items-center justify-center ${
                  doorOpen ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at 60% 50%, rgba(251,191,36,0.45), rgba(17,24,39,0.95) 75%)',
                }}
              >
                <span className="font-display font-bold text-xs sm:text-sm text-[#FDE047] px-2 py-1 rounded bg-black/50 border border-[#FDE047]/60">
                  EXIT OPEN
                </span>
              </div>

              {/* Left-hinged Door Panel */}
              <div
                className={`door-leaf ${doorOpen ? 'is-open' : ''} relative w-full h-full border-r-[3px] border-[#1E1B18] flex flex-col justify-between p-2 sm:p-3`}
                style={{ backgroundColor: room.palette.door }}
              >
                <span className="absolute -left-1.5 top-[14%] w-2.5 h-5 rounded-sm bg-[#1E1B18] border border-[#94A3B8]" />
                <span className="absolute -left-1.5 bottom-[14%] w-2.5 h-5 rounded-sm bg-[#1E1B18] border border-[#94A3B8]" />
                <div className="w-full h-[42%] border-[3px] border-[#1E1B18] rounded-sm bg-black/10" />
                <div className="w-full h-[42%] border-[3px] border-[#1E1B18] rounded-sm bg-black/10" />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#FBBF24] border-[2.5px] border-[#1E1B18]" />
              </div>
            </button>
          </div>

          {/* Interactive Room Objects */}
          {room.objects.map((obj) => {
            const isDiscovered = discoveredClueIds.includes(obj.id);
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => handleObjectClick(obj)}
                style={{
                  left: `${obj.x}%`,
                  top: `${obj.y}%`,
                  width: `${obj.width}%`,
                  height: `${obj.height}%`,
                }}
                className="group absolute z-10 cursor-pointer focus:outline-none focus:ring-3 focus:ring-[#FBBF24] rounded-xl transition-transform duration-150 hover:scale-105 active:scale-95"
                aria-label={`Inspect ${obj.name}`}
              >
                <RoomObjectSVG
                  kind={obj.kind}
                  opened={isDiscovered && obj.opensContainer}
                  accentColor={room.palette.accent}
                />

                {/* Hover Object Tooltip */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1E1B18] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow">
                  {obj.name}
                </span>

                {/* Visual Marker */}
                {obj.isQuestionObject ? (
                  <span
                    className={`absolute -top-2 -right-2 border-2 border-[#1E1B18] rounded-full p-1 shadow ${
                      doorOpen ? 'bg-[#10B981] text-white' : 'bg-[#FCA5A5] text-[#7F1D1D]'
                    }`}
                  >
                    {doorOpen ? <Check className="w-3 h-3 stroke-[3]" /> : <KeyRound className="w-3 h-3" />}
                  </span>
                ) : isDiscovered ? (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#10B981] border-2 border-[#1E1B18] flex items-center justify-center text-white">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                ) : null}
              </button>
            );
          })}

          {/* Toast Feedback Banner */}
          {toast && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 comic-card-sm bg-[#FEF08A] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#1E1B18] flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="w-4 h-4 text-[#B45309]" />
              <span>{toast}</span>
            </div>
          )}

          {/* Clue Object Inspection Banner */}
          {inspectedClueObj && (
            <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:bottom-4 sm:w-[520px] z-20 comic-card bg-[#FFFDF8] rounded-2xl p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold text-[#0369A1]">Room Clue Discovered</div>
                  <h3 className="text-base font-bold text-[#1E1B18]">{inspectedClueObj.inspectionTitle}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedClueObj(null)}
                  className="p-1 rounded-lg border-2 border-[#1E1B18] bg-[#F3EFE6] hover:bg-[#FCA5A5]"
                  aria-label="Close clue"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#3F3A34]">{inspectedClueObj.inspectionText}</p>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Investigation Prompt Bar */}
      <footer className="bg-[#FFFDF8] border-t-[3px] border-[#1E1B18] px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[#44403C]">
            <Search className="w-4 h-4 text-[#B45309] shrink-0" />
            <span>
              <strong className="text-[#1E1B18]">Mission:</strong> {room.storyIntro}
            </span>
          </div>
          <span className="font-bold text-[#991B1B]">
            Click objects inside the room to uncover clues & fix the door error
          </span>
        </div>
      </footer>

      {/* Question Object Modal: Enter Missing Character / Operation (NO Coding Terminal) */}
      {activeQuestionObj && (
        <div className="fixed inset-0 z-40 bg-black/65 flex items-center justify-center p-3 sm:p-5">
          <div className="comic-card bg-[#FFFDF8] rounded-2xl max-w-xl w-full overflow-hidden">
            {/* Modal Header */}
            <div className="bg-[#FEE2E2] border-b-[3px] border-[#1E1B18] px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#991B1B]">
                  {activeQuestionObj.inspectionTitle} · {challenge.bugType}
                </div>
                <h2 className="text-lg font-bold text-[#1E1B18] truncate">{challenge.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setActiveQuestionObj(null);
                }}
                className="comic-btn bg-white p-1.5 rounded-xl"
                aria-label="Close bug question"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              <p className="text-sm text-[#3F3A34]">{activeQuestionObj.inspectionText}</p>

              {/* Code Snippet Box: plain unhighlighted code until player asks for a hint */}
              {showErrorHighlight ? (
                <div className="bg-[#161B22] border-[3px] border-[#1E1B18] rounded-xl p-3.5 sm:p-4 font-mono text-xs sm:text-sm text-[#E2E8F0] overflow-x-auto leading-relaxed whitespace-pre-wrap">
                  <span>{room.codeBefore}</span>
                  <span className="inline-flex items-center gap-1 mx-0.5 px-2 py-0.5 rounded-md bg-[#7F1D1D] border border-[#F87171] text-[#FCA5A5] font-bold">
                    {answer.trim() ? (
                      <span className="text-[#FDE047]">{answer}</span>
                    ) : (
                      <span>{room.wrongDisplay}</span>
                    )}
                  </span>
                  <span>{room.codeAfter}</span>
                </div>
              ) : (
                <pre className="bg-[#161B22] border-[3px] border-[#1E1B18] rounded-xl p-3.5 sm:p-4 font-mono text-xs sm:text-sm text-[#E2E8F0] overflow-x-auto leading-relaxed whitespace-pre-wrap m-0">
                  {room.plainCode}
                </pre>
              )}

              {/* Error Prompt & Input Form */}
              <form onSubmit={handleSubmitFix} className="space-y-3">
                <label className="block text-xs sm:text-sm font-bold text-[#1E1B18]">
                  {showErrorHighlight
                    ? room.promptQuestion
                    : 'Spot the error in the code above and enter the missing character, keyword, or operation:'}
                </label>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => {
                      setAnswer(e.target.value);
                      setErrorFeedback(null);
                    }}
                    placeholder={room.placeholder}
                    autoFocus
                    spellCheck={false}
                    autoCapitalize="off"
                    autoComplete="off"
                    className="flex-1 px-3.5 py-2.5 bg-white border-[3px] border-[#1E1B18] rounded-xl font-mono text-sm font-bold text-[#1E1B18] focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="comic-btn bg-[#10B981] text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-60 whitespace-nowrap"
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    <span>Fix & Unlock Door</span>
                  </button>
                </div>

                {/* Clickable Quick Character / Operation Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-[#78716C]">Quick Pick:</span>
                  {room.quickChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setAnswer(chip);
                        setErrorFeedback(null);
                      }}
                      className={`px-3 py-1 rounded-lg border-2 border-[#1E1B18] font-mono text-xs font-bold transition-colors ${
                        answer === chip
                          ? 'bg-[#FBBF24] text-[#1E1B18]'
                          : 'bg-[#F3EFE6] text-[#1E1B18] hover:bg-[#FEF3C7]'
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </form>

              {errorFeedback && (
                <div className="bg-[#FEF2F2] border-2 border-[#EF4444] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#991B1B] flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorFeedback}</span>
                </div>
              )}

              {/* Insight Hints Panel */}
              <div className="bg-[#FFFBEB] border-2 border-[#1E1B18] rounded-xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E1B18]">
                    <InsightLightbulbIcon className="w-4 h-4" />
                    <span>Insights ({revealedIndices.length}/3)</span>
                  </div>
                  {revealedIndices.length < 3 && (
                    <button
                      type="button"
                      disabled={hintLoading}
                      onClick={handleRevealHint}
                      className="comic-btn bg-[#FDE047] px-3 py-1 rounded-lg text-xs font-bold disabled:opacity-60"
                    >
                      {hintLoading ? 'Revealing...' : 'Use 1 Insight'}
                    </button>
                  )}
                </div>

                {hintError && (
                  <div className="text-xs font-semibold text-[#B91C1C]">{hintError}</div>
                )}

                {showBuyInsights && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleBuy('SINGLE')}
                      className="comic-btn bg-white px-2.5 py-1 rounded-lg text-xs font-bold"
                    >
                      +1 Insight · 25 Tokens
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBuy('BUNDLE')}
                      className="comic-btn bg-[#5CE1E6] px-2.5 py-1 rounded-lg text-xs font-bold"
                    >
                      +3 Insights · 60 Tokens
                    </button>
                  </div>
                )}

                {revealedIndices.length > 0 && (
                  <div className="space-y-1.5">
                    {revealedIndices.map((idx) => (
                      <div
                        key={idx}
                        className="bg-white border-2 border-[#1E1B18] rounded-lg px-2.5 py-1.5 text-xs text-[#1E1B18]"
                      >
                        <strong className="text-[#B45309]">Insight {idx + 1}:</strong>{' '}
                        {challenge.hints[idx]}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Room Escaped Celebration Overlay */}
      {solvedResult && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="comic-card bg-[#FFFDF8] rounded-2xl max-w-md w-full p-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D1FAE5] border-[3px] border-[#1E1B18] mx-auto">
              <CheckCircle2 className="w-9 h-9 text-[#047857]" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#991B1B]">
                Glitch Hunt Room {room.levelNumber} Cleared!
              </div>
              <h2 className="text-2xl font-bold text-[#1E1B18] mt-0.5">Door Unlocked!</h2>
              <p className="text-sm text-[#44403C] mt-1">
                Your fix passed all Java checks and swung open the {room.environment} exit door.
              </p>
            </div>

            <div className="bg-[#FEF9C3] border-2 border-[#1E1B18] rounded-xl px-4 py-3 flex items-center justify-center gap-2 font-bold text-base text-[#1E1B18]">
              <TokenCoinIcon className="w-5 h-5" />
              <span>+{solvedResult.tokensEarned} Tokens Earned</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onBackToLevels();
                }}
                className="comic-btn bg-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold"
              >
                All Glitch Hunt Rooms
              </button>
              {hasNextLevel && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onNextLevel();
                  }}
                  className="comic-btn bg-[#5CE1E6] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5"
                >
                  <span>Next Glitch Hunt Room</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
