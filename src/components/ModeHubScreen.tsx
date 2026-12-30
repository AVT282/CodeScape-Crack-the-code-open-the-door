import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Lock, Play } from 'lucide-react';
import type {
  ChallengeMode,
  Difficulty,
  JavaChallengeDef,
  ModeProgressState,
  PlayerProfile,
  SubmissionResponse,
} from '../types.ts';
import { DebugModeIllustration, InsightLightbulbIcon, TokenCoinIcon, WriteCodeIllustration } from './CartoonIcons.tsx';
import { DebugRoomScene } from './DebugRoomScene.tsx';
import { CodeChamberRoomScene } from './CodeChamberRoomScene.tsx';
import { DEBUG_ROOMS } from '../data/debugRooms.ts';
import { WRITE_CODE_ROOMS } from '../data/writeCodeRooms.ts';
import { soundFX } from '../utils/sound.ts';

interface ModeHubScreenProps {
  mode: ChallengeMode;
  challenges: JavaChallengeDef[];
  modeProgress: ModeProgressState[];
  player: PlayerProfile;
  onBackHome: () => void;
  onOpenSyntaxLibrary: (topicId?: string) => void;
  onUseInsight: (challengeId: string) => Promise<{ success: boolean; error?: string }>;
  onBuyInsights: (pack: 'SINGLE' | 'BUNDLE') => Promise<{ success: boolean; error?: string }>;
  onChallengeSolved: (submission: SubmissionResponse) => void;
}

export const ModeHubScreen: React.FC<ModeHubScreenProps> = ({
  mode,
  challenges,
  modeProgress,
  player,
  onBackHome,
  onOpenSyntaxLibrary,
  onUseInsight,
  onBuyInsights,
  onChallengeSolved,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | Difficulty>('ALL');
  const [page, setPage] = useState(0);
  const [activeChallenge, setActiveChallenge] = useState<JavaChallengeDef | null>(null);
  const [noticeBanner, setNoticeBanner] = useState<string | null>(null);

  const isDebug = mode === 'DEBUG';
  const perPage = 12;

  const filteredChallenges = useMemo(() => {
    return challenges.filter((c) => {
      if (difficultyFilter !== 'ALL' && c.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [challenges, difficultyFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredChallenges.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const pageItems = filteredChallenges.slice(safePage * perPage, (safePage + 1) * perPage);
  const completedCount = modeProgress.filter((p) => p.completed).length;

  return (
    <div className="min-h-screen bg-[#F7F1E5] flex flex-col">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 flex-1 flex flex-col">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onBackHome();
              }}
              className="comic-btn bg-white px-3.5 py-2 rounded-xl flex items-center gap-2 font-bold text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Home</span>
            </button>
            <div className="flex items-center gap-3">
              {isDebug ? (
                <DebugModeIllustration className="w-12 h-12 shrink-0" />
              ) : (
                <WriteCodeIllustration className="w-12 h-12 shrink-0" />
              )}
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1B18]">
                  {isDebug
                    ? `Glitch Hunt · ${challenges.length} Bug Hunts`
                    : `Code Chamber · ${challenges.length} Escape Chambers`}
                </h1>
                <p className="text-xs sm:text-sm text-[#57534E]">
                  {isDebug
                    ? 'Diagnose broken Java code, compiler errors, runtime exceptions, and off-by-one bugs.'
                    : 'Search each chamber to uncover the hidden Code Console and write Java solutions to escape.'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="bg-white border-[2.5px] border-[#1E1B18] px-3 py-1.5 rounded-xl text-xs font-bold tabular-nums">
              {completedCount}/{challenges.length} Cleared
            </div>
            <div className="bg-[#FFFBEB] border-[2.5px] border-[#1E1B18] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 tabular-nums">
              <InsightLightbulbIcon className="w-4 h-4" />
              <span>{player.insights}</span>
            </div>
            <div className="bg-white border-[2.5px] border-[#1E1B18] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 tabular-nums">
              <TokenCoinIcon className="w-4 h-4" />
              <span>{player.tokens}</span>
            </div>
          </div>
        </header>

        {/* Difficulty Filter Tabs & Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2 flex-wrap">
            {(['ALL', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setDifficultyFilter(diff);
                  setPage(0);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border-2 border-[#1E1B18] transition-colors ${
                  difficultyFilter === diff
                    ? isDebug
                      ? 'bg-[#FCA5A5] text-[#1E1B18]'
                      : 'bg-[#5CE1E6] text-[#1E1B18]'
                    : 'bg-white text-[#44403C] hover:bg-[#FEF3C7]'
                }`}
              >
                {diff === 'ALL' ? `All (${challenges.length})` : diff.charAt(0) + diff.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {noticeBanner && (
            <div className="comic-card-sm bg-[#FEF3C7] px-4 py-1.5 rounded-xl text-xs font-bold text-[#1E1B18]">
              {noticeBanner}
            </div>
          )}
        </div>

        {/* 3-Column Paginated Challenge Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 content-start">
          {pageItems.map((ch) => {
            const levelNum = ch.modeLevel ?? 1;
            const mp = modeProgress.find((p) => p.challengeId === ch.id);
            const isUnlocked = mp?.unlocked ?? levelNum === 1;
            const isCompleted = mp?.completed ?? false;

            if (!isUnlocked) {
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    soundFX.playError();
                    setNoticeBanner(`Complete ${isDebug ? 'Glitch Hunt' : 'Code Chamber'} Level ${levelNum - 1} first to unlock Level ${levelNum}.`);
                  }}
                  className="comic-card relative rounded-2xl p-4 bg-[#E5E7EB] text-left flex flex-col justify-between gap-3 opacity-85 hover:opacity-95 transition-opacity cursor-not-allowed"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#4B5563]">
                    <span>
                      Level {levelNum} · {ch.difficulty}
                    </span>
                    <span className="flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" /> Locked
                    </span>
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#374151]">{ch.title}</h2>
                    <p className="text-xs text-[#6B7280] mt-1">{ch.category}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t-2 border-[#D1D5DB] text-xs font-bold text-[#6B7280]">
                    <span>+{ch.tokenReward} Tokens</span>
                    <span>Clear Level {levelNum - 1}</span>
                  </div>
                </button>
              );
            }

            return (
              <div
                key={ch.id}
                className={`comic-card relative rounded-2xl p-4 flex flex-col justify-between gap-3 ${
                  isCompleted ? 'bg-[#FFFDF8]' : isDebug ? 'bg-[#FFF5F5]' : 'bg-[#F0FDFA]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1">
                    <span className={isDebug ? 'text-[#991B1B]' : 'text-[#0369A1]'}>
                      Level {levelNum} · {ch.difficulty}
                    </span>
                    {isCompleted ? (
                      <span className="text-[#047857] flex items-center gap-1 font-bold">
                        <Check className="w-4 h-4 stroke-[3]" /> Cleared
                      </span>
                    ) : (
                      <span className="text-[#B45309] font-bold">Unlocked</span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-[#1E1B18] leading-snug">{ch.title}</h2>
                  <p className="text-xs font-semibold text-[#78716C] mt-0.5">
                    {ch.category}
                    {isDebug && ch.bugType ? ` · ${ch.bugType}` : ''}
                  </p>
                  <p className="text-xs text-[#44403C] mt-2 line-clamp-2 leading-relaxed">
                    {isDebug && ch.symptom ? ch.symptom : ch.problemStatement}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t-2 border-[#E7E5E4]">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#92400E] tabular-nums">
                    <TokenCoinIcon className="w-4 h-4" />
                    <span>+{ch.tokenReward} Tokens</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setNoticeBanner(null);
                      setActiveChallenge(ch);
                    }}
                    className={`comic-btn px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      isDebug ? 'bg-[#FCA5A5] text-[#1E1B18]' : 'bg-[#5CE1E6] text-[#1E1B18]'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isCompleted ? 'Replay' : isDebug ? 'Investigate Room' : 'Enter Chamber'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Pagination Arrows */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-6 pb-2">
            <div>
              {safePage > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setPage((p) => Math.max(0, p - 1));
                  }}
                  aria-label="Previous page"
                  className="comic-btn bg-white px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[3]" />
                  <span>
                    {difficultyFilter === 'ALL'
                      ? `Levels ${(safePage - 1) * perPage + 1}–${safePage * perPage}`
                      : `Previous ${perPage}`}
                  </span>
                </button>
              )}
            </div>
            <div className="text-xs font-bold text-[#57534E]">
              Page {safePage + 1} of {totalPages}
            </div>
            <div>
              {safePage < totalPages - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setPage((p) => Math.min(totalPages - 1, p + 1));
                  }}
                  aria-label="Next page"
                  className="comic-btn bg-white px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5"
                >
                  <span>
                    {difficultyFilter === 'ALL'
                      ? `Levels ${(safePage + 1) * perPage + 1}–${Math.min(
                          (safePage + 2) * perPage,
                          filteredChallenges.length
                        )}`
                      : `Next ${Math.min(perPage, filteredChallenges.length - (safePage + 1) * perPage)}`}
                  </span>
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {activeChallenge && isDebug && (
        <div className="fixed inset-0 z-30 bg-[#1E1B18] overflow-y-auto">
          <DebugRoomScene
            challenge={activeChallenge}
            room={
              DEBUG_ROOMS.find((r) => r.challengeId === activeChallenge.id) ?? DEBUG_ROOMS[0]
            }
            modeProgress={modeProgress.find((p) => p.challengeId === activeChallenge.id)}
            player={player}
            hasNextLevel={(activeChallenge.modeLevel ?? 0) < challenges.length}
            onBackToLevels={() => setActiveChallenge(null)}
            onNextLevel={() => {
              const nextNum = (activeChallenge.modeLevel ?? 0) + 1;
              const nextCh = challenges.find((c) => (c.modeLevel ?? 0) === nextNum);
              if (nextCh) {
                setActiveChallenge(nextCh);
              } else {
                setActiveChallenge(null);
              }
            }}
            onOpenSyntaxLibrary={(topicId) => onOpenSyntaxLibrary(topicId)}
            onUseInsight={onUseInsight}
            onBuyInsights={onBuyInsights}
            onSolved={(sub) => {
              onChallengeSolved(sub);
              setNoticeBanner(
                `Cleared Glitch Hunt Room ${activeChallenge.modeLevel}: "${activeChallenge.title}"! Earned +${sub.tokensEarned} Tokens.`
              );
            }}
          />
        </div>
      )}

      {activeChallenge && !isDebug && (
        <div className="fixed inset-0 z-30 bg-[#1E1B18] overflow-y-auto">
          <CodeChamberRoomScene
            challenge={activeChallenge}
            room={
              WRITE_CODE_ROOMS.find((r) => r.challengeId === activeChallenge.id) ?? WRITE_CODE_ROOMS[0]
            }
            modeProgress={modeProgress.find((p) => p.challengeId === activeChallenge.id)}
            player={player}
            hasNextLevel={(activeChallenge.modeLevel ?? 0) < challenges.length}
            onBackToLevels={() => setActiveChallenge(null)}
            onNextLevel={() => {
              const nextNum = (activeChallenge.modeLevel ?? 0) + 1;
              const nextCh = challenges.find((c) => (c.modeLevel ?? 0) === nextNum);
              if (nextCh) {
                setActiveChallenge(nextCh);
              } else {
                setActiveChallenge(null);
              }
            }}
            onOpenSyntaxLibrary={(topicId) => onOpenSyntaxLibrary(topicId)}
            onUseInsight={onUseInsight}
            onBuyInsights={onBuyInsights}
            onSolved={(sub) => {
              onChallengeSolved(sub);
              setNoticeBanner(
                `Escaped Code Chamber ${activeChallenge.modeLevel}: "${activeChallenge.title}"! Earned +${sub.tokensEarned} Tokens.`
              );
            }}
          />
        </div>
      )}
    </div>
  );
};
