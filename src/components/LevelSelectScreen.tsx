import React, { useState } from 'react';
import { ArrowLeft, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import type { LevelDef, LevelProgressState, PlayerProfile } from '../types.ts';
import { InsightLightbulbIcon, TokenCoinIcon } from './CartoonIcons.tsx';
import { soundFX } from '../utils/sound.ts';

interface LevelSelectScreenProps {
  levels: LevelDef[];
  progress: LevelProgressState[];
  player: PlayerProfile;
  onBackHome: () => void;
  onSelectLevel: (levelId: number) => void;
}

const LockedClothCard: React.FC<{ levelId: number; title: string }> = ({ levelId, title }) => (
  <div className="relative aspect-square bg-[#E5E7EB] border-[3.5px] border-[#1E1B18] rounded-xl shadow-[0_4px_0_#1E1B18] overflow-hidden flex flex-col items-center justify-center select-none opacity-95">
    {/* Draped cloth illustration inspired by mobile escape-room reference */}
    <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <path
        d="M0,10 Q38,48 92,42 L120,76 L120,0 L0,0 Z"
        fill="#9CA3AF"
        stroke="#1E1B18"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M0,10 L18,60 Q45,54 78,44"
        fill="none"
        stroke="#1E1B18"
        strokeWidth="2.5"
      />
      {/* Padlock */}
      <circle cx="60" cy="64" r="19" fill="#FFFFFF" stroke="#1E1B18" strokeWidth="3.5" />
      <path
        d="M49,50 V42 A11,11 0 0,1 71,42 V50"
        fill="none"
        stroke="#1E1B18"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="60" cy="61" r="3.5" fill="#1E1B18" />
      <path d="M58,63 L62,63 L63,72 L57,72 Z" fill="#1E1B18" />
    </svg>
    <span className="relative z-10 mt-20 text-[11px] font-bold text-[#374151] px-2 truncate max-w-full">
      Room {levelId} · {title}
    </span>
  </div>
);

export const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({
  levels,
  progress,
  player,
  onBackHome,
  onSelectLevel,
}) => {
  const perPage = 12;
  const totalPages = Math.ceil(levels.length / perPage);
  const [page, setPage] = useState(0);

  const pageLevels = levels.slice(page * perPage, (page + 1) * perPage);
  const completedCount = progress.filter((p) => p.completed).length;

  return (
    <div className="min-h-screen level-select-bg flex flex-col">
      {/* Top Bar */}
      <header className="px-4 sm:px-8 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3 max-w-5xl w-full mx-auto">
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onBackHome();
          }}
          className="comic-btn bg-white px-3.5 py-2 rounded-xl flex items-center gap-2 font-bold text-sm"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Home</span>
        </button>

        <div className="text-center">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white comic-text-outline tracking-wide">
            ESCAPE ROOMS
          </h1>
          <p className="text-xs font-bold text-[#1E1B18]">
            Page {page + 1} of {totalPages} · {completedCount}/{levels.length} Rooms Cleared
          </p>
        </div>

        <div className="flex items-center gap-2">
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

      {/* 3-Column Grid of 12 Levels per page */}
      <main className="flex-1 flex flex-col justify-between max-w-4xl w-full mx-auto px-4 sm:px-8 py-4">
        <div
          key={page}
          className="grid grid-cols-3 gap-3.5 sm:gap-5 transition-all duration-200"
        >
          {pageLevels.map((lvl) => {
            const lp = progress.find((p) => p.levelId === lvl.id);
            const isUnlocked = lp?.unlocked ?? lvl.id === 1;
            const isCompleted = lp?.completed ?? false;
            const isCurrent = isUnlocked && !isCompleted;

            if (!isUnlocked) {
              return <LockedClothCard key={lvl.id} levelId={lvl.id} title={lvl.environment} />;
            }

            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onSelectLevel(lvl.id);
                }}
                className={`group relative aspect-square rounded-xl border-[4px] border-[#5C3A21] outline outline-[3px] outline-[#1E1B18] shadow-[0_5px_0_#1E1B18] transition-transform duration-150 hover:-translate-y-1 active:translate-y-0.5 flex flex-col items-center justify-center p-2 text-center cursor-pointer ${
                  isCurrent ? 'bg-[#FEF3C7]' : 'bg-[#FFF5E8]'
                }`}
              >
                <div className="text-[10px] sm:text-xs font-bold text-[#92400E] leading-tight line-clamp-1">
                  {lvl.environment}
                </div>
                <span className="font-display font-bold text-3xl sm:text-5xl text-[#27272A] tabular-nums my-0.5 sm:my-1">
                  {lvl.id}
                </span>
                <div className="text-[10px] font-bold text-[#57534E] line-clamp-1">
                  {lvl.mode === 'DEBUG' ? 'Glitch Hunt' : 'Code Chamber'}
                </div>

                {isCompleted ? (
                  <span
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#22C55E] border-[3px] border-[#1E1B18] flex items-center justify-center text-white shadow"
                    title="Completed"
                  >
                    <Check className="w-5 h-5 stroke-[3.5]" />
                  </span>
                ) : (
                  <span className="absolute -top-2.5 right-2 bg-[#FBBF24] border-2 border-[#1E1B18] px-2 py-0.5 rounded-md text-[10px] font-bold text-[#1E1B18]">
                    NEXT
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom-left / Bottom-right Page Navigation Arrows */}
        <div className="flex items-center justify-between pt-6 pb-2">
          <div>
            {page > 0 && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setPage((p) => Math.max(0, p - 1));
                }}
                aria-label="Previous page of levels"
                className="comic-btn bg-white w-12 h-12 rounded-2xl flex items-center justify-center"
              >
                <ChevronLeft className="w-7 h-7 stroke-[3]" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setPage(idx);
                }}
                aria-label={`Page ${idx + 1}`}
                className={`w-3.5 h-3.5 rounded-full border-2 border-[#1E1B18] transition-colors ${
                  page === idx ? 'bg-[#FBBF24]' : 'bg-white'
                }`}
              />
            ))}
          </div>

          <div>
            {page < totalPages - 1 && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setPage((p) => Math.min(totalPages - 1, p + 1));
                }}
                aria-label="Next page of levels"
                className="comic-btn bg-white w-12 h-12 rounded-2xl flex items-center justify-center"
              >
                <ChevronRight className="w-7 h-7 stroke-[3]" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
