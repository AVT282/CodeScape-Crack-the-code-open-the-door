import React, { useEffect } from 'react';
import { ArrowRight, Home, RotateCcw } from 'lucide-react';
import type { CompletionResponse } from '../types.ts';
import { InsightLightbulbIcon, TokenCoinIcon } from './CartoonIcons.tsx';
import { soundFX } from '../utils/sound.ts';

interface LevelClearModalProps {
  completion: CompletionResponse;
  hasNextLevel: boolean;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onNextLevel: () => void;
}

export const LevelClearModal: React.FC<LevelClearModalProps> = ({
  completion,
  hasNextLevel,
  onPlayAgain,
  onGoHome,
  onNextLevel,
}) => {
  useEffect(() => {
    soundFX.playLevelClear();
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${String(s).padStart(2, '0')}s`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="relative max-w-md w-full flex flex-col items-center">
        {/* Sunburst & Level Medal Header */}
        <div className="relative flex flex-col items-center -mb-6 z-10">
          <svg
            viewBox="0 0 180 180"
            className="w-36 h-36 sunburst-spin opacity-90 pointer-events-none"
            aria-hidden="true"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points="90,90 80,6 100,6"
                fill="#FDE047"
                opacity="0.4"
                transform={`rotate(${i * 30} 90 90)`}
              />
            ))}
          </svg>
          <div className="absolute top-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-b from-[#FDE047] to-[#D97706] border-[4px] border-[#1E1B18] shadow-[0_4px_0_#1E1B18] flex items-center justify-center">
            <span className="font-display font-bold text-3xl text-white comic-text-outline-sm tabular-nums">
              {completion.levelId}
            </span>
          </div>
        </div>

        {/* Ribbon Banner */}
        <div className="z-20 bg-[#FBBF24] border-[3.5px] border-[#1E1B18] shadow-[0_4px_0_#1E1B18] rounded-xl px-7 py-2 -mb-4">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white comic-text-outline tracking-wide">
            LEVEL CLEARED
          </h2>
        </div>

        {/* Summary Card */}
        <div className="comic-card bg-[#FFFDF8] rounded-2xl w-full pt-8 pb-5 px-5 sm:px-6 space-y-4">
          <div className="text-center">
            <div className="text-xs font-bold text-[#047857]">
              Challenge Result: ALL TEST CASES PASSED
            </div>
            <p className="text-xs text-[#57534E] mt-0.5">
              {completion.bonusBreakdown.alreadyCompleted
                ? 'Room replayed! Earned replay Tokens.'
                : completion.unlockedNextLevelId
                  ? `Room ${completion.unlockedNextLevelId} is now unlocked!`
                  : 'All 24 Escape Rooms conquered!'}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-[#F3EFE6] border-2 border-[#1E1B18] rounded-xl p-2.5 text-center">
              <div className="text-[11px] font-bold text-[#57534E]">Time Taken</div>
              <div className="font-display font-bold text-base text-[#1E1B18] tabular-nums mt-0.5">
                {formatTime(completion.timeTakenSec)}
              </div>
            </div>
            <div className="bg-[#FEF9C3] border-2 border-[#1E1B18] rounded-xl p-2.5 text-center">
              <div className="text-[11px] font-bold text-[#854D0E]">Tokens Earned</div>
              <div className="font-display font-bold text-base text-[#1E1B18] tabular-nums mt-0.5 flex items-center justify-center gap-1">
                <TokenCoinIcon className="w-4 h-4" />
                <span>+{completion.tokensEarned}</span>
              </div>
            </div>
            <div className="bg-[#FFFBEB] border-2 border-[#1E1B18] rounded-xl p-2.5 text-center">
              <div className="text-[11px] font-bold text-[#92400E]">Insights Used</div>
              <div className="font-display font-bold text-base text-[#1E1B18] tabular-nums mt-0.5 flex items-center justify-center gap-1">
                <InsightLightbulbIcon className="w-4 h-4" />
                <span>{completion.insightsUsed}</span>
              </div>
            </div>
          </div>

          {/* Reward Breakdown */}
          {!completion.bonusBreakdown.alreadyCompleted && (
            <div className="bg-[#ECFDF5] border-2 border-[#1E1B18] rounded-xl px-3.5 py-2 text-xs text-[#065F46] flex flex-wrap items-center justify-between gap-2">
              <span>Base: +{completion.bonusBreakdown.base}</span>
              <span>Speed Bonus: +{completion.bonusBreakdown.speedBonus}</span>
              <span>No-Hint Bonus: +{completion.bonusBreakdown.noHintBonus}</span>
            </div>
          )}

          {/* 3 Action Buttons: PLAY AGAIN, HOME, NEXT LEVEL */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onPlayAgain();
              }}
              className="comic-btn bg-[#E2E8F0] py-2.5 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1"
            >
              <RotateCcw className="w-4 h-4" />
              <span>PLAY AGAIN</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onGoHome();
              }}
              className="comic-btn bg-[#FEF3C7] py-2.5 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1"
            >
              <Home className="w-4 h-4" />
              <span>HOME</span>
            </button>

            <button
              type="button"
              disabled={!hasNextLevel}
              onClick={() => {
                soundFX.playClick();
                onNextLevel();
              }}
              className="comic-btn bg-[#5CE1E6] py-2.5 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 disabled:opacity-45"
            >
              <ArrowRight className="w-4 h-4" />
              <span>{hasNextLevel ? 'NEXT LEVEL' : 'FINISHED'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
