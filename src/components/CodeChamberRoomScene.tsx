import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import type {
  JavaChallengeDef,
  LevelDef,
  ModeProgressState,
  PlayerProfile,
  SubmissionResponse,
} from '../types.ts';
import type { WriteCodeRoomDef, WriteCodeRoomObjectDef } from '../data/writeCodeRooms.ts';
import { InsightLightbulbIcon, TokenCoinIcon } from './CartoonIcons.tsx';
import { RoomBackgroundSVG, RoomObjectSVG } from './RoomIllustration.tsx';
import { JavaChallengeModal } from './JavaChallengeModal.tsx';
import { soundFX } from '../utils/sound.ts';

interface CodeChamberRoomSceneProps {
  challenge: JavaChallengeDef;
  room: WriteCodeRoomDef;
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

export const CodeChamberRoomScene: React.FC<CodeChamberRoomSceneProps> = ({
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
  const [inspectedClueObj, setInspectedClueObj] = useState<WriteCodeRoomObjectDef | null>(null);
  const [discoveredClueIds, setDiscoveredClueIds] = useState<string[]>([]);
  const [consoleFound, setConsoleFound] = useState(false);
  const [showConsole, setShowConsole] = useState(false);

  const [doorOpen, setDoorOpen] = useState(false);
  const [solvedResult, setSolvedResult] = useState<SubmissionResponse | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    setInspectedClueObj(null);
    setDiscoveredClueIds([]);
    setConsoleFound(false);
    setShowConsole(false);
    setDoorOpen(false);
    setSolvedResult(null);
    setToast(null);
    setElapsedSeconds(0);
  }, [challenge.id]);

  useEffect(() => {
    if (doorOpen) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [challenge.id, doorOpen]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleObjectClick = (obj: WriteCodeRoomObjectDef) => {
    if (obj.isQuestionObject) {
      if (!consoleFound) {
        soundFX.playClueFound();
        setConsoleFound(true);
        setToast(`Hidden Code Console found inside "${obj.name}"!`);
      } else {
        soundFX.playClick();
      }
      setInspectedClueObj(null);
      setShowConsole(true);
      return;
    }

    soundFX.playClick();
    setToast(`Nothing secret here. Clues are unlocked using Insights!`);
  };

  const handleDoorClick = () => {
    if (doorOpen) {
      soundFX.playClick();
      return;
    }
    soundFX.playError();
    if (consoleFound) {
      const qObj = room.objects.find((o) => o.isQuestionObject);
      setToast(
        `Door Locked! Open the Code Console in "${qObj?.name ?? 'the discovered object'}" and submit your solution.`
      );
    } else {
      setToast('Door Locked! Search the room objects to locate the hidden Code Console.');
    }
  };

  const handleConsoleSolved = (submission: SubmissionResponse) => {
    setShowConsole(false);
    setDoorOpen(true);
    soundFX.playDoorOpen();
    setToast('Solution Accepted! The exit door swings open!');
    onSolved(submission);
    window.setTimeout(() => {
      setSolvedResult(submission);
    }, 900);
  };

  const bgLevelStub = {
    id: room.roomBgId,
    palette: room.palette,
  } as LevelDef;

  const discoveredClues = room.objects
    .filter((o) => !o.isQuestionObject && discoveredClueIds.includes(o.id))
    .map((o) => ({ title: o.inspectionTitle, text: o.inspectionText }));

  const questionObject = room.objects.find((o) => o.isQuestionObject);

  return (
    <div className="min-h-screen flex flex-col bg-[#1E1B18]">
      {/* Top Code Chamber HUD */}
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
            <span>Code Chambers</span>
          </button>
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-[#0369A1] truncate flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                Code Chamber {room.levelNumber} · {room.environment} · {challenge.difficulty}
              </span>
            </div>
            <h1 className="text-sm sm:text-base font-bold text-[#1E1B18] truncate">
              {challenge.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {consoleFound && (
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setShowConsole(true);
              }}
              className="comic-btn bg-[#5CE1E6] px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Open Console</span>
            </button>
          )}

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
                    'radial-gradient(circle at 60% 50%, rgba(92,225,230,0.48), rgba(17,24,39,0.95) 75%)',
                }}
              >
                <span className="font-display font-bold text-xs sm:text-sm text-[#5CE1E6] px-2 py-1 rounded bg-black/50 border border-[#5CE1E6]/60">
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

          {/* Interactive Room Objects (NO pre-discovery spoilers!) */}
          {room.objects.map((obj) => {
            const isDiscovered = discoveredClueIds.includes(obj.id);
            const showFoundConsoleBadge = obj.isQuestionObject && (consoleFound || doorOpen);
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
                className="group absolute z-10 cursor-pointer focus:outline-none focus:ring-3 focus:ring-[#5CE1E6] rounded-xl transition-transform duration-150 hover:scale-105 active:scale-95"
                aria-label={`Search ${obj.name}`}
              >
                <RoomObjectSVG
                  kind={obj.kind}
                  opened={(isDiscovered || showFoundConsoleBadge) && obj.opensContainer}
                  accentColor={room.palette.accent}
                />

                {/* Hover Object Tooltip */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1E1B18] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow">
                  {obj.name}
                </span>

                {/* Post-search status badge only */}
                {showFoundConsoleBadge ? (
                  <span
                    className={`absolute -top-2 -right-2 border-2 border-[#1E1B18] rounded-full p-1 shadow ${
                      doorOpen ? 'bg-[#10B981] text-white' : 'bg-[#5CE1E6] text-[#1E1B18]'
                    }`}
                  >
                    {doorOpen ? <Check className="w-3 h-3 stroke-[3]" /> : <Terminal className="w-3 h-3" />}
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
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 comic-card-sm bg-[#FEF08A] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#1E1B18] flex items-center gap-2 whitespace-nowrap max-w-[92%] overflow-hidden text-ellipsis">
              <Sparkles className="w-4 h-4 text-[#B45309] shrink-0" />
              <span className="truncate">{toast}</span>
            </div>
          )}

          {/* Clue Object Inspection Banner */}
          {inspectedClueObj && (
            <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:bottom-4 sm:w-[540px] z-20 comic-card bg-[#FFFDF8] rounded-2xl p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold text-[#0369A1]">Object Inspected</div>
                  <h3 className="text-base font-bold text-[#1E1B18]">{inspectedClueObj.inspectionTitle}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedClueObj(null)}
                  className="p-1 rounded-lg border-2 border-[#1E1B18] bg-[#F3EFE6] hover:bg-[#FCA5A5]"
                  aria-label="Close inspection"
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
            <Search className="w-4 h-4 text-[#0369A1] shrink-0" />
            <span>
              <strong className="text-[#1E1B18]">Mission:</strong> {room.storyIntro}
            </span>
          </div>
          <span className="font-bold text-[#0369A1]">
            {consoleFound
              ? `Console found in ${questionObject?.name ?? 'room'} — solve it to unlock the door!`
              : 'Search objects inside the room to find where the Code Console is hidden'}
          </span>
        </div>
      </footer>

      {/* Code Console Modal (opened only when the hidden question object is clicked) */}
      {showConsole && (
        <JavaChallengeModal
          challenge={challenge}
          modeProgress={modeProgress}
          player={player}
          discoveredClues={[
            ...(questionObject
              ? [
                  {
                    title: questionObject.inspectionTitle,
                    text: questionObject.inspectionText,
                  },
                ]
              : []),
            ...discoveredClues,
          ]}
          submitLabel="Submit Solution"
          elapsedSeconds={elapsedSeconds}
          onClose={() => setShowConsole(false)}
          onOpenSyntaxLibrary={(topicId) => onOpenSyntaxLibrary(topicId)}
          onUseInsight={() => onUseInsight(challenge.id)}
          onBuyInsights={onBuyInsights}
          onSolved={handleConsoleSolved}
        />
      )}

      {/* Room Escaped Celebration Overlay */}
      {solvedResult && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="comic-card bg-[#FFFDF8] rounded-2xl max-w-md w-full p-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#D1FAE5] border-[3px] border-[#1E1B18] mx-auto">
              <CheckCircle2 className="w-9 h-9 text-[#047857]" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#0369A1]">
                Code Chamber {room.levelNumber} Cleared!
              </div>
              <h2 className="text-2xl font-bold text-[#1E1B18] mt-0.5">Door Unlocked!</h2>
              <p className="text-sm text-[#44403C] mt-1">
                Your Java solution passed all test cases and opened the {room.environment} exit door.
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
                All Code Chambers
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
                  <span>Next Code Chamber</span>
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
