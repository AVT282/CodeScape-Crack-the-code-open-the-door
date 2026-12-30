import React, { useEffect, useMemo, useState } from 'react';
import { Delete, Lightbulb, Terminal, X } from 'lucide-react';
import type { RoomKeypadConfig } from '../data/roomKeypads.ts';
import type { PlayerProfile } from '../types.ts';
import { soundFX } from '../utils/sound.ts';

interface KeypadLockModalProps {
  levelId: number;
  roomTitle: string;
  config: RoomKeypadConfig;
  player: PlayerProfile;
  onClose: () => void;
  onUnlockSuccess: (enteredCode: string) => void;
  onOpenTerminal: () => void;
  onUseInsight: () => Promise<{ success: boolean; error?: string }>;
}

const BombGlyph: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    <path d="M22 10 L26 6" stroke="#1E1B18" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M26 6 L29 4 M27 8 L31 7" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="17" y="8" width="6" height="4" rx="1" fill="#475569" stroke="#1E1B18" strokeWidth="2" />
    <circle cx="17" cy="21" r="10.5" fill="#1E1B18" />
    <path d="M12 16 A6 6 0 0 1 18 14" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const KeypadLockModal: React.FC<KeypadLockModalProps> = ({
  levelId,
  roomTitle,
  config,
  player,
  onClose,
  onUnlockSuccess,
  onOpenTerminal,
  onUseInsight,
}) => {
  const [entered, setEntered] = useState<string[]>([]);
  const [bombsLeft, setBombsLeft] = useState(2);
  const [eliminatedChars, setEliminatedChars] = useState<string[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [status, setStatus] = useState<'IDLE' | 'WRONG' | 'SUCCESS'>('IDLE');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [hintBusy, setHintBusy] = useState(false);

  const codeChars = useMemo(() => config.exitCode.split(''), [config.exitCode]);

  const handleKeyPress = (ch: string) => {
    if (status === 'SUCCESS' || entered.length >= 4 || eliminatedChars.includes(ch)) return;
    soundFX.playClick();
    const next = [...entered, ch];
    setEntered(next);
    setFeedback(null);

    if (next.length === 4) {
      const attempt = next.join('');
      if (attempt === config.exitCode) {
        setStatus('SUCCESS');
        setFeedback('EXIT CODE ACCEPTED! Door unlocking...');
        soundFX.playTestPass();
        window.setTimeout(() => {
          onUnlockSuccess(attempt);
        }, 550);
      } else {
        setStatus('WRONG');
        soundFX.playError();
        setFeedback('Incorrect 4-letter code. Check clues or solve via the Coding Terminal.');
        window.setTimeout(() => {
          setEntered([]);
          setStatus('IDLE');
        }, 650);
      }
    }
  };

  const handleBackspace = () => {
    if (status === 'SUCCESS' || entered.length === 0) return;
    soundFX.playClick();
    setEntered((prev) => prev.slice(0, -1));
    setFeedback(null);
  };

  const handleUseBomb = () => {
    if (bombsLeft <= 0 || status === 'SUCCESS') return;
    const wrongRemaining = config.keypadChars.filter(
      (ch) => !codeChars.includes(ch) && !eliminatedChars.includes(ch)
    );
    if (wrongRemaining.length === 0) {
      setFeedback('All decoy keys have already been cleared!');
      return;
    }
    soundFX.playClueFound();
    const toRemove = wrongRemaining.slice(0, 3);
    setEliminatedChars((prev) => [...prev, ...toRemove]);
    setBombsLeft((b) => b - 1);
    setFeedback(`Eliminated ${toRemove.length} decoy keys!`);
  };

  const handleUseHint = async () => {
    if (hintBusy || status === 'SUCCESS') return;
    if (revealedCount >= 4) {
      setFeedback(`Door Code Revealed: ${config.exitCode}`);
      return;
    }
    soundFX.playClick();
    setHintBusy(true);
    try {
      const res = await onUseInsight();
      if (!res.success) {
        soundFX.playError();
        setFeedback(res.error ?? 'No Insights remaining. Solve via Coding Terminal or earn more Tokens.');
        return;
      }
      soundFX.playClueFound();
      const nextRev = revealedCount + 1;
      setRevealedCount(nextRev);
      setFeedback(`Insight Revealed Letter #${nextRev}: "${codeChars[nextRev - 1]}"`);
    } finally {
      setHintBusy(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Backspace') {
        handleBackspace();
        return;
      }
      const up = e.key.toUpperCase();
      if (/^[A-Z0-9]$/.test(up) && config.keypadChars.includes(up)) {
        handleKeyPress(up);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Split 12 keys into 3 rows of 4 keys each so right-side action buttons align row-for-row
  const rows = [
    config.keypadChars.slice(0, 4),
    config.keypadChars.slice(4, 8),
    config.keypadChars.slice(8, 12),
  ];

  return (
    <div className="fixed inset-0 z-40 bg-black/65 flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-[440px]">
        {/* Floating Circular Close X Button */}
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onClose();
          }}
          aria-label="Close door keypad"
          className="comic-btn absolute -top-4 -right-3 z-20 w-11 h-11 rounded-full bg-white flex items-center justify-center"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        {/* Main Cartoon Door Keypad Frame */}
        <div className="comic-card rounded-2xl overflow-hidden bg-[#93C5FD]">
          {/* Mint Top Header Strip with Rivets */}
          <div className="bg-[#A7F3D0] border-b-[3px] border-[#1E1B18] px-4 py-2 flex items-center justify-between">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1E1B18]" />
            <span className="font-display font-bold text-xs sm:text-sm text-[#1E1B18] tracking-wide">
              ROOM {levelId} DOOR KEYPAD
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#1E1B18]" />
          </div>

          {/* Riddle Prompt */}
          <div className="px-4 pt-3 pb-2 text-center">
            <p className="text-xs font-bold text-[#1E3A8A] leading-snug">
              {roomTitle} · {config.riddle}
            </p>
          </div>

          {/* Dark-Blue Horizontal Band with 4 Input Slots */}
          <div className="bg-[#4F6DB8] border-y-[3px] border-[#1E1B18] py-4 px-5 flex items-center justify-center gap-3">
            {[0, 1, 2, 3].map((slotIdx) => {
              const char = entered[slotIdx];
              const hintedChar = slotIdx < revealedCount ? codeChars[slotIdx] : null;
              return (
                <div
                  key={slotIdx}
                  className={`w-14 h-14 sm:w-15 sm:h-15 rounded-xl border-[3px] flex items-center justify-center font-display font-bold text-2xl sm:text-3xl transition-colors ${
                    status === 'SUCCESS'
                      ? 'bg-[#10B981] border-[#064E3B] text-white'
                      : status === 'WRONG'
                        ? 'bg-[#EF4444] border-[#7F1D1D] text-white'
                        : char
                          ? 'bg-[#FFFDF8] border-[#1E1B18] text-[#1E1B18] shadow-[0_3px_0_#1E1B18]'
                          : 'bg-[#3B529A] border-[#273A73] text-[#93C5FD]/60'
                  }`}
                >
                  {char ?? hintedChar ?? ''}
                </div>
              );
            })}
          </div>

          {/* Keypad Grid (4x3 Keys + Right Action Column) */}
          <div className="p-4 sm:p-5 space-y-3">
            <div className="space-y-2.5">
              {rows.map((row, rIdx) => (
                <div key={rIdx} className="grid grid-cols-5 gap-2 sm:gap-2.5 items-stretch">
                  {row.map((ch) => {
                    const isEliminated = eliminatedChars.includes(ch);
                    return (
                      <button
                        key={ch}
                        type="button"
                        disabled={isEliminated || status === 'SUCCESS'}
                        onClick={() => handleKeyPress(ch)}
                        className={`aspect-square rounded-xl font-display font-bold text-xl sm:text-2xl flex items-center justify-center transition-all ${
                          isEliminated
                            ? 'bg-[#60A5FA]/40 border-2 border-dashed border-[#1E3A8A]/35 text-transparent cursor-not-allowed'
                            : 'comic-btn bg-white text-[#1E1B18] cursor-pointer'
                        }`}
                      >
                        {ch}
                      </button>
                    );
                  })}

                  {/* Right Column Action Button for Each Row */}
                  {rIdx === 0 && (
                    <button
                      type="button"
                      disabled={bombsLeft <= 0 || status === 'SUCCESS'}
                      onClick={handleUseBomb}
                      title="Eliminate 3 wrong decoy keys"
                      className={`comic-btn aspect-square rounded-xl flex flex-col items-center justify-center leading-none ${
                        bombsLeft > 0 ? 'bg-[#FBCFE8] text-[#1E1B18]' : 'bg-[#CBD5E1] text-[#64748B] opacity-70'
                      }`}
                    >
                      <BombGlyph className="w-6 h-6" />
                      <span className="text-[11px] font-bold tabular-nums -mt-0.5">{bombsLeft}</span>
                    </button>
                  )}

                  {rIdx === 1 && (
                    <button
                      type="button"
                      disabled={hintBusy || status === 'SUCCESS'}
                      onClick={handleUseHint}
                      title="Spend 1 Insight to reveal a code letter"
                      className="comic-btn aspect-square rounded-xl bg-[#FEF08A] text-[#1E1B18] flex flex-col items-center justify-center leading-none"
                    >
                      <Lightbulb className="w-5 h-5 stroke-[2.5]" />
                      <span className="text-[10px] font-bold tabular-nums mt-0.5">
                        {player.insights} Ins
                      </span>
                    </button>
                  )}

                  {rIdx === 2 && (
                    <button
                      type="button"
                      disabled={entered.length === 0 || status === 'SUCCESS'}
                      onClick={handleBackspace}
                      aria-label="Backspace"
                      title="Delete last letter"
                      className="comic-btn aspect-square rounded-xl bg-white text-[#1E1B18] flex items-center justify-center disabled:opacity-60"
                    >
                      <Delete className="w-6 h-6 stroke-[2.5]" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {feedback && (
              <div
                className={`rounded-xl border-2 border-[#1E1B18] px-3 py-2 text-xs font-bold text-center ${
                  status === 'SUCCESS'
                    ? 'bg-[#D1FAE5] text-[#065F46]'
                    : status === 'WRONG'
                      ? 'bg-[#FEE2E2] text-[#991B1B]'
                      : 'bg-[#FFFBEB] text-[#92400E]'
                }`}
              >
                {feedback}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenTerminal();
              }}
              className="comic-btn w-full bg-[#FBBF24] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#1E1B18] flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              <span>Solve via Java Coding Terminal Instead</span>
            </button>
          </div>

          {/* Mint Bottom Bar with Rivets */}
          <div className="bg-[#A7F3D0] border-t-[3px] border-[#1E1B18] px-4 py-2 flex items-center justify-between">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1E1B18]" />
            <span className="text-[11px] font-bold text-[#1E1B18]">
              Type keys or solve Java code to unlock
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#1E1B18]" />
          </div>
        </div>
      </div>
    </div>
  );
};
