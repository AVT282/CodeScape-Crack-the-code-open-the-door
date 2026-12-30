import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  KeyRound,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import type {
  CompletionResponse,
  LevelDef,
  LevelProgressState,
  PlayerProfile,
  RoomObjectDef,
  SubmissionResponse,
} from '../types.ts';
import { InsightLightbulbIcon, TokenCoinIcon } from './CartoonIcons.tsx';
import { RoomBackgroundSVG, RoomObjectSVG } from './RoomIllustration.tsx';
import { JavaChallengeModal } from './JavaChallengeModal.tsx';
import { KeypadLockModal } from './KeypadLockModal.tsx';
import { getRoomKeypadConfig } from '../data/roomKeypads.ts';
import { soundFX } from '../utils/sound.ts';

interface RoomSceneProps {
  level: LevelDef;
  levelProgress: LevelProgressState;
  player: PlayerProfile;
  onBackToLevels: () => void;
  onOpenSyntaxLibrary: (topicId?: string) => void;
  onDiscoverClue: (levelId: number, clueId: string) => Promise<{
    alreadyDiscovered: boolean;
    tokensAwarded: number;
  }>;
  onUseInsight: (levelId: number) => Promise<{ success: boolean; error?: string }>;
  onBuyInsights: (pack: 'SINGLE' | 'BUNDLE') => Promise<{ success: boolean; error?: string }>;
  onLevelSolved: (submission: SubmissionResponse, timeTakenSec: number) => void;
  onEnterOpenDoor: (timeTakenSec: number) => Promise<CompletionResponse | void>;
}

export const RoomScene: React.FC<RoomSceneProps> = ({
  level,
  levelProgress,
  player,
  onBackToLevels,
  onOpenSyntaxLibrary,
  onDiscoverClue,
  onUseInsight,
  onBuyInsights,
  onLevelSolved,
  onEnterOpenDoor,
}) => {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [inspectedObj, setInspectedObj] = useState<RoomObjectDef | null>(null);
  const [showTerminal, setShowTerminal] = useState(false);
  const [showKeypad, setShowKeypad] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [pendingSubmission, setPendingSubmission] = useState<SubmissionResponse | null>(null);

  const keypadConfig = getRoomKeypadConfig(level.id);

  useEffect(() => {
    setElapsedSec(0);
    setShowIntro(true);
    setInspectedObj(null);
    setShowTerminal(false);
    setShowKeypad(false);
    setDoorOpen(false);
    setPendingSubmission(null);
    setToast(null);
  }, [level.id]);

  useEffect(() => {
    if (doorOpen) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [doorOpen, level.id]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const clueObjects = level.roomObjects.filter((o) => o.clueTitle);
  const discoveredClueEntries = clueObjects
    .filter((o) => levelProgress.discoveredClues.includes(o.id))
    .map((o) => ({ title: o.clueTitle!, text: o.clueText! }));

  const handleObjectClick = async (obj: RoomObjectDef) => {
    soundFX.playClick();
    if (obj.isTerminal) {
      setShowTerminal(true);
      return;
    }

    if (obj.requiresClueId && !levelProgress.discoveredClues.includes(obj.requiresClueId)) {
      setInspectedObj({
        ...obj,
        inspectionText: obj.lockedMessage ?? 'You need to inspect another clue in the room first.',
      });
      return;
    }

    setInspectedObj(obj);
    if (obj.clueTitle) {
      const res = await onDiscoverClue(level.id, obj.id);
      if (!res.alreadyDiscovered) {
        soundFX.playClueFound();
        setToast(`Clue Discovered: ${obj.clueTitle} (+${res.tokensAwarded} Tokens)`);
      }
    }
  };

  const handleChallengeSolved = (sub: SubmissionResponse) => {
    setShowTerminal(false);
    setPendingSubmission(sub);
    setDoorOpen(true);
    soundFX.playDoorOpen();
    setToast('Exit Code Accepted! The hinged door swings open!');

    // Automatically enter the open door after watching the hinge swing animation
    window.setTimeout(() => {
      onLevelSolved(sub, elapsedSec);
    }, 1150);
  };

  const handleKeypadUnlocked = (code: string) => {
    setShowKeypad(false);
    setDoorOpen(true);
    soundFX.playDoorOpen();
    setToast(`Keypad Code "${code}" Accepted! The hinged door swings open!`);

    window.setTimeout(() => {
      onEnterOpenDoor(elapsedSec);
    }, 1150);
  };

  const handleDoorClick = () => {
    if (doorOpen) {
      soundFX.playClick();
      if (pendingSubmission) {
        onLevelSolved(pendingSubmission, elapsedSec);
      } else {
        onEnterOpenDoor(elapsedSec);
      }
      return;
    }
    soundFX.playError();
    setToast('The exit door is locked! Tap the wall keypad or solve the coding terminal.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1E1B18]">
      {/* Compact Top Game HUD */}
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
            <span>Rooms</span>
          </button>
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-[#B45309] truncate">
              Level {level.id} · {level.environment} · {level.mode === 'DEBUG' ? 'Glitch Hunt' : 'Code Chamber'}
            </div>
            <h1 className="text-sm sm:text-base font-bold text-[#1E1B18] truncate">{level.title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="bg-[#F3EFE6] border-2 border-[#1E1B18] px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#0369A1]" />
            <span>{formatTimer(elapsedSec)}</span>
          </div>

          <div className="bg-[#FEF9C3] border-2 border-[#1E1B18] px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 tabular-nums">
            <Search className="w-3.5 h-3.5 text-[#B45309]" />
            <span>
              {discoveredClueEntries.length}/{clueObjects.length} Clues
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setShowTerminal(true);
            }}
            className="comic-btn bg-[#5CE1E6] px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Open Terminal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onOpenSyntaxLibrary(level.challenge.relatedTopicId);
            }}
            className="comic-btn bg-white px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1"
            title="Open Codepedia"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#0284C7]" />
            <span className="hidden sm:inline">Codepedia</span>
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
          {/* Unique Level SVG Environment */}
          <RoomBackgroundSVG level={level} />

          {/* Hinged Exit Door + Adjacent Keypad */}
          <div
            className="absolute z-10 flex items-center gap-2 sm:gap-3"
            style={{ left: '53%', top: '17%', width: '25%', height: '53%' }}
          >
            {/* Doorway Frame */}
            <button
              type="button"
              onClick={handleDoorClick}
              aria-label={doorOpen ? 'Exit through opened door' : 'Locked exit door'}
              className="door-frame relative w-[76%] h-full bg-[#111827] border-[4px] border-[#1E1B18] rounded-t-md cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#FBBF24] group"
              style={{ boxShadow: `0 0 0 6px ${level.palette.doorFrame}` }}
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

              {/* Hinged Door Panel rotating around left hinge */}
              <div
                className={`door-leaf ${doorOpen ? 'is-open' : ''} relative w-full h-full border-r-[3px] border-[#1E1B18] flex flex-col justify-between p-2 sm:p-3`}
                style={{ backgroundColor: level.palette.door }}
              >
                {/* Left Side Hinges */}
                <span className="absolute -left-1.5 top-[14%] w-2.5 h-5 rounded-sm bg-[#1E1B18] border border-[#94A3B8]" />
                <span className="absolute -left-1.5 bottom-[14%] w-2.5 h-5 rounded-sm bg-[#1E1B18] border border-[#94A3B8]" />

                {/* Door Architectural Panels */}
                <div className="w-full h-[42%] border-[3px] border-[#1E1B18] rounded-sm bg-black/10" />
                <div className="w-full h-[42%] border-[3px] border-[#1E1B18] rounded-sm bg-black/10" />

                {/* Right-side Doorknob */}
                <span className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#FBBF24] border-[2.5px] border-[#1E1B18]" />
              </div>
            </button>

            {/* Wall Keypad beside door */}
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                if (!doorOpen) setShowKeypad(true);
              }}
              title="Open Door Keypad Lock"
              aria-label="Open Door Keypad Lock"
              className="w-[22%] min-w-[38px] max-w-[54px] bg-[#CBD5E1] border-[3px] border-[#1E1B18] rounded-lg p-1 sm:p-1.5 shadow-[0_3px_0_#1E1B18] hover:scale-105 transition-transform cursor-pointer"
            >
              <div
                className={`h-3 sm:h-4 rounded-sm border-2 border-[#1E1B18] mb-1.5 flex items-center justify-center text-[7px] font-mono font-bold ${
                  doorOpen ? 'bg-[#10B981] text-white' : 'bg-[#1E293B] text-[#F87171]'
                }`}
              >
                {doorOpen ? 'OK' : 'LOCK'}
              </div>
              <div className="grid grid-cols-3 gap-0.5 sm:gap-1">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="aspect-square rounded-[2px] bg-white border border-[#1E1B18]"
                  />
                ))}
              </div>
            </button>
          </div>

          {/* Interactive Room Objects */}
          {level.roomObjects.map((obj) => {
            const isDiscovered = levelProgress.discoveredClues.includes(obj.id);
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
                  accentColor={level.palette.accent}
                />

                {/* Label Tooltip on hover */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1E1B18] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow">
                  {obj.name}
                </span>

                {/* Discovered Checkmark or Terminal Indicator */}
                {obj.isTerminal ? (
                  <span className="absolute -top-2 -right-2 bg-[#5CE1E6] border-2 border-[#1E1B18] rounded-full p-1 shadow">
                    <KeyRound className="w-3 h-3 text-[#1E1B18]" />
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

          {/* Story Intro Card Overlay */}
          {showIntro && (
            <div className="absolute inset-0 z-20 bg-black/55 flex items-center justify-center p-4">
              <div className="comic-card bg-[#FFFDF8] rounded-2xl max-w-lg w-full p-5 sm:p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#B45309]">
                      Room {level.id} · {level.environment}
                    </div>
                    <h2 className="text-2xl font-bold text-[#1E1B18]">{level.title}</h2>
                  </div>
                  <span className="text-xs font-bold text-[#57534E] tabular-nums">
                    Target: {Math.floor(level.timeLimitSec / 60)}m {level.timeLimitSec % 60}s
                  </span>
                </div>
                <p className="text-sm text-[#3F3A34] leading-relaxed">{level.storyIntro}</p>
                <div className="bg-[#FEF3C7] border-2 border-[#1E1B18] rounded-xl p-3 text-xs text-[#78350F]">
                  <span className="font-bold">Mystery Objective:</span> {level.mysterySummary}
                </div>
                <div className="flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setShowIntro(false);
                    }}
                    className="comic-btn bg-[#5CE1E6] px-5 py-2.5 rounded-xl font-bold text-sm"
                  >
                    Investigate Room
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Object Inspection Dialogue Card */}
          {inspectedObj && (
            <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:bottom-4 sm:w-[540px] z-20 comic-card bg-[#FFFDF8] rounded-2xl p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold text-[#0369A1]">Object Inspection</div>
                  <h3 className="text-base font-bold text-[#1E1B18]">{inspectedObj.inspectionTitle}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setInspectedObj(null);
                  }}
                  className="p-1 rounded-lg border-2 border-[#1E1B18] bg-[#F3EFE6] hover:bg-[#FCA5A5]"
                  aria-label="Close inspection"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#3F3A34]">{inspectedObj.inspectionText}</p>
              {inspectedObj.clueTitle && (
                <div className="bg-[#ECFDF5] border-2 border-[#1E1B18] rounded-xl px-3 py-2 text-xs text-[#065F46]">
                  <span className="font-bold">Clue Logged — {inspectedObj.clueTitle}:</span>{' '}
                  {inspectedObj.clueText}
                </div>
              )}
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setInspectedObj(null);
                    setShowTerminal(true);
                  }}
                  className="comic-btn bg-[#FBBF24] px-3.5 py-1.5 rounded-xl text-xs font-bold"
                >
                  Open Coding Terminal
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Evidence Notebook Strip */}
      <footer className="bg-[#FFFDF8] border-t-[3px] border-[#1E1B18] px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-[#1E1B18]">Evidence Notebook:</span>
            {discoveredClueEntries.length === 0 ? (
              <span className="text-xs text-[#78716C]">
                Click glowing objects inside the room to uncover clues and earn discovery Tokens.
              </span>
            ) : (
              discoveredClueEntries.map((c, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-[#FEF9C3] border-2 border-[#1E1B18] rounded-lg px-2.5 py-1 font-medium text-[#422006]"
                >
                  <strong className="font-bold">{c.title}:</strong> {c.text}
                </span>
              ))
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setShowIntro(true);
            }}
            className="text-xs font-bold text-[#0369A1] hover:underline whitespace-nowrap"
          >
            Re-read Story Brief
          </button>
        </div>
      </footer>

      {/* Door Keypad Lock Modal */}
      {showKeypad && (
        <KeypadLockModal
          levelId={level.id}
          roomTitle={level.title}
          config={keypadConfig}
          player={player}
          onClose={() => setShowKeypad(false)}
          onUnlockSuccess={handleKeypadUnlocked}
          onOpenTerminal={() => {
            setShowKeypad(false);
            setShowTerminal(true);
          }}
          onUseInsight={() => onUseInsight(level.id)}
        />
      )}

      {/* Java Challenge Terminal Modal */}
      {showTerminal && (
        <JavaChallengeModal
          challenge={level.challenge}
          levelProgress={levelProgress}
          player={player}
          discoveredClues={discoveredClueEntries}
          submitLabel="Submit & Unlock Door"
          elapsedSeconds={elapsedSec}
          onClose={() => setShowTerminal(false)}
          onOpenSyntaxLibrary={(topicId) => onOpenSyntaxLibrary(topicId)}
          onUseInsight={() => onUseInsight(level.id)}
          onBuyInsights={onBuyInsights}
          onSolved={handleChallengeSolved}
        />
      )}
    </div>
  );
};
