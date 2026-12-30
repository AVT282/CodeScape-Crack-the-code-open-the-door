import React, { useState } from 'react';
import {
  Compass,
  DoorOpen,
  Settings,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { LevelProgressState, PlayerProfile } from '../types.ts';
import {
  CodeScapeLogo,
  DebugModeIllustration,
  InsightLightbulbIcon,
  PlayerAvatarIcon,
  SyntaxLibraryIllustration,
  TokenCoinIcon,
  WriteCodeIllustration,
} from './CartoonIcons.tsx';
import { soundFX } from '../utils/sound.ts';

interface HomeScreenProps {
  player: PlayerProfile;
  progress: LevelProgressState[];
  onOpenDebugMode: () => void;
  onOpenWriteCode: () => void;
  onOpenSyntaxLibrary: () => void;
  onOpenLevelSelect: () => void;
  onQuickPlayRoom: (levelId: number) => void;
  onUpdateProfile: (updates: { username?: string; avatarId?: string; soundEnabled?: boolean }) => Promise<void>;
  onBuyInsights: (pack: 'SINGLE' | 'BUNDLE') => Promise<{ success: boolean; error?: string }>;
  onResetProgress: () => Promise<void>;
}

const AVATAR_OPTIONS = [
  { id: 'detective', label: 'Detective' },
  { id: 'coder', label: 'Coder' },
  { id: 'alchemist', label: 'Alchemist' },
  { id: 'architect', label: 'Architect' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  player,
  progress,
  onOpenDebugMode,
  onOpenWriteCode,
  onOpenSyntaxLibrary,
  onOpenLevelSelect,
  onQuickPlayRoom,
  onUpdateProfile,
  onBuyInsights,
  onResetProgress,
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [showInsightsShop, setShowInsightsShop] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [draftName, setDraftName] = useState(player.username);
  const [draftAvatar, setDraftAvatar] = useState(player.avatarId);
  const [shopError, setShopError] = useState<string | null>(null);

  const totalRooms = progress.length || 24;
  const completedCount = progress.filter((p) => p.completed).length;
  const progressPct = Math.round((completedCount / totalRooms) * 100);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    await onUpdateProfile({ username: draftName, avatarId: draftAvatar });
    setShowSettings(false);
  };

  const handleToggleSound = async () => {
    const next = !player.soundEnabled;
    soundFX.setEnabled(next);
    if (next) soundFX.playClick();
    await onUpdateProfile({ soundEnabled: next });
  };

  const handleBuy = async (pack: 'SINGLE' | 'BUNDLE') => {
    soundFX.playClick();
    setShopError(null);
    const res = await onBuyInsights(pack);
    if (!res.success) {
      soundFX.playError();
      setShopError(res.error ?? 'Insufficient Tokens.');
    } else {
      soundFX.playClueFound();
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F1E5] flex flex-col relative overflow-hidden">
      {/* Subtle Illustrated Room Wall & Floor Backdrop */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 bg-[#DFCBB0] border-t-[4px] border-[#1E1B18] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-28 h-4 bg-[#B0855B] border-t-[3px] border-[#1E1B18] pointer-events-none"
        aria-hidden="true"
      />

      {/* Top HUD Bar */}
      <header className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        {/* Player Profile & Progress */}
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            setDraftName(player.username);
            setDraftAvatar(player.avatarId);
            setShowSettings(true);
          }}
          className="comic-btn bg-white px-3 py-1.5 rounded-2xl flex items-center gap-2.5"
        >
          <PlayerAvatarIcon avatarId={player.avatarId} className="w-9 h-9" />
          <div className="text-left pr-1">
            <div className="font-bold text-sm text-[#1E1B18] leading-tight">{player.username}</div>
            <div className="text-[11px] font-semibold text-[#57534E] tabular-nums">
              {completedCount}/{totalRooms} Rooms Escaped ({progressPct}%)
            </div>
          </div>
        </button>

        {/* Tokens, Insights, Sound, Settings */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setShopError(null);
              setShowInsightsShop(true);
            }}
            className="comic-btn bg-[#FFFBEB] px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-sm font-bold tabular-nums"
            title="Insights — Click to get more"
          >
            <InsightLightbulbIcon className="w-5 h-5" />
            <span>{player.insights}</span>
            <span className="text-xs text-[#B45309] ml-0.5">+</span>
          </button>

          <div className="bg-white border-[3px] border-[#1E1B18] shadow-[0_3px_0_#1E1B18] px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-sm font-bold tabular-nums">
            <TokenCoinIcon className="w-5 h-5" />
            <span>{player.tokens}</span>
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={player.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="comic-btn bg-white p-2 rounded-xl"
          >
            {player.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-[#9CA3AF]" />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setDraftName(player.username);
              setDraftAvatar(player.avatarId);
              setShowSettings(true);
            }}
            aria-label="Open settings"
            className="comic-btn bg-white p-2 rounded-xl"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-4 flex flex-col items-center justify-center gap-6">
        {/* CodeScape Illustrated Logo */}
        <div className="flex flex-col items-center text-center">
          <CodeScapeLogo size="lg" />
          <p className="text-sm sm:text-base font-semibold text-[#44403C] max-w-xl mt-2">
            Investigate mysterious rooms, uncover hidden clues, debug broken Java programs, and unlock every exit door.
          </p>
        </div>

        {/* Three Large Interactive Illustrated Mode Icons */}
        <section
          aria-label="Primary Game Modes"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full"
        >
          {/* 1. GLITCH HUNT */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onOpenDebugMode();
            }}
            className="comic-btn bg-[#FFFDF8] hover:bg-[#FEF2F2] rounded-2xl p-5 flex flex-col items-center text-center gap-3 cursor-pointer"
          >
            <DebugModeIllustration className="w-24 h-24 sm:w-28 sm:h-28" />
            <div>
              <h2 className="font-display font-bold text-xl text-[#1E1B18]">GLITCH HUNT</h2>
              <p className="text-xs text-[#57534E] mt-1">
                Hunt syntax, loop, and logic bugs in broken Java code.
              </p>
            </div>
          </button>

          {/* 2. CODE CHAMBER */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onOpenWriteCode();
            }}
            className="comic-btn bg-[#FFFDF8] hover:bg-[#ECFEFF] rounded-2xl p-5 flex flex-col items-center text-center gap-3 cursor-pointer"
          >
            <WriteCodeIllustration className="w-24 h-24 sm:w-28 sm:h-28" />
            <div>
              <h2 className="font-display font-bold text-xl text-[#1E1B18]">CODE CHAMBER</h2>
              <p className="text-xs text-[#57534E] mt-1">
                Explore hidden chambers, find the console, and solve Java puzzles.
              </p>
            </div>
          </button>

          {/* 3. CODEPEDIA */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onOpenSyntaxLibrary();
            }}
            className="comic-btn bg-[#FFFDF8] hover:bg-[#FFFBEB] rounded-2xl p-5 flex flex-col items-center text-center gap-3 cursor-pointer"
          >
            <SyntaxLibraryIllustration className="w-24 h-24 sm:w-28 sm:h-28" />
            <div>
              <h2 className="font-display font-bold text-xl text-[#1E1B18]">CODEPEDIA</h2>
              <p className="text-xs text-[#57534E] mt-1">
                Explore 13 Java categories with runnable examples and guides.
              </p>
            </div>
          </button>
        </section>

        {/* Escape Room Adventure & Level Select Bar */}
        <section className="comic-card bg-[#5CE1E6] rounded-2xl w-full p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-[#FBBF24] border-[3px] border-[#1E1B18] flex items-center justify-center shrink-0">
              <DoorOpen className="w-7 h-7 text-[#1E1B18]" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-[#1E1B18]">
                24-Room Escape Adventure
              </h2>
              <div className="flex items-center gap-2 justify-center sm:justify-start mt-1">
                <div className="w-36 h-3 bg-white border-2 border-[#1E1B18] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#10B981] transition-all duration-300"
                    style={{ width: `${Math.max(4, progressPct)}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-[#1E1B18] tabular-nums">
                  Room {player.currentLevel} Ready
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenLevelSelect();
              }}
              className="comic-btn bg-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 whitespace-nowrap"
            >
              <Compass className="w-4 h-4 text-[#0284C7]" />
              <span>Level Selection</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onQuickPlayRoom(player.currentLevel);
              }}
              className="comic-btn bg-[#FBBF24] px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 whitespace-nowrap"
            >
              <DoorOpen className="w-4 h-4" />
              <span>Enter Room {player.currentLevel}</span>
            </button>
          </div>
        </section>
      </main>

      {/* Insights Shop Modal */}
      {showInsightsShop && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="comic-card bg-[#FFFDF8] rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <InsightLightbulbIcon className="w-6 h-6" />
                <h2 className="text-xl font-bold">Insights Supply</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowInsightsShop(false)}
                className="p-1.5 rounded-lg border-2 border-[#1E1B18] bg-[#F3EFE6]"
                aria-label="Close Insights supply"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#44403C]">
              Every room challenge has 3 progressive Insights. Exchange Tokens earned from escaping rooms or replaying cleared rooms!
            </p>
            <div className="flex items-center justify-between bg-[#FEF9C3] border-2 border-[#1E1B18] rounded-xl px-4 py-2.5 text-sm font-bold">
              <span>Your Balance</span>
              <span className="flex items-center gap-3 tabular-nums">
                <span className="flex items-center gap-1">
                  <InsightLightbulbIcon className="w-4 h-4" /> {player.insights}
                </span>
                <span className="flex items-center gap-1">
                  <TokenCoinIcon className="w-4 h-4" /> {player.tokens}
                </span>
              </span>
            </div>

            {shopError && (
              <div className="bg-[#FEE2E2] border-2 border-[#EF4444] rounded-xl px-3 py-2 text-xs font-bold text-[#991B1B]">
                {shopError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleBuy('SINGLE')}
                className="comic-btn bg-white p-3.5 rounded-xl text-left space-y-1"
              >
                <div className="font-bold text-sm">+1 Insight</div>
                <div className="text-xs font-bold text-[#B45309] flex items-center gap-1">
                  <TokenCoinIcon className="w-3.5 h-3.5" /> 25 Tokens
                </div>
              </button>
              <button
                type="button"
                onClick={() => handleBuy('BUNDLE')}
                className="comic-btn bg-[#5CE1E6] p-3.5 rounded-xl text-left space-y-1"
              >
                <div className="font-bold text-sm">+3 Insights</div>
                <div className="text-xs font-bold text-[#1E1B18] flex items-center gap-1">
                  <TokenCoinIcon className="w-3.5 h-3.5" /> 60 Tokens
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Player Profile & Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="comic-card bg-[#FFFDF8] rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Player Profile & Settings</h2>
              <button
                type="button"
                onClick={() => {
                  setShowSettings(false);
                  setConfirmReset(false);
                }}
                className="p-1.5 rounded-lg border-2 border-[#1E1B18] bg-[#F3EFE6]"
                aria-label="Close settings"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#57534E] mb-1">
                  Agent Name
                </label>
                <input
                  type="text"
                  value={draftName}
                  maxLength={24}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border-[2.5px] border-[#1E1B18] rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
                />
              </div>

              <div>
                <span className="block text-xs font-bold text-[#57534E] mb-1.5">
                  Choose Avatar
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setDraftAvatar(av.id);
                      }}
                      className={`p-2 rounded-xl border-2 border-[#1E1B18] flex flex-col items-center gap-1 ${
                        draftAvatar === av.id ? 'bg-[#FEF3C7]' : 'bg-white'
                      }`}
                    >
                      <PlayerAvatarIcon avatarId={av.id} className="w-9 h-9" />
                      <span className="text-[10px] font-bold">{av.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between bg-[#F3EFE6] border-2 border-[#1E1B18] rounded-xl px-3.5 py-2.5">
                <span className="text-sm font-bold">Sound Effects</span>
                <button
                  type="button"
                  onClick={handleToggleSound}
                  className={`comic-btn px-3 py-1 rounded-lg text-xs font-bold ${
                    player.soundEnabled ? 'bg-[#10B981] text-white' : 'bg-[#CBD5E1] text-[#1E1B18]'
                  }`}
                >
                  {player.soundEnabled ? 'Enabled' : 'Muted'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="text-xs font-bold text-[#B91C1C] hover:underline"
                  >
                    Reset Game Progress
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await onResetProgress();
                        setConfirmReset(false);
                        setShowSettings(false);
                      }}
                      className="comic-btn bg-[#EF4444] text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="text-xs font-bold text-[#57534E]"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="comic-btn bg-[#FBBF24] px-5 py-2 rounded-xl text-sm font-bold"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
