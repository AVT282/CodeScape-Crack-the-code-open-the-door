import { useCallback, useEffect, useState } from 'react';
import type {
  ChallengeMode,
  CompletionResponse,
  GameScreen,
  LevelDef,
  LevelProgressState,
  ModeProgressState,
  PlayerProfile,
  SubmissionResponse,
} from './types.ts';
import { LEVELS } from './data/levels.ts';
import { DEBUG_CHALLENGES, WRITE_CODE_CHALLENGES } from './data/modeChallenges.ts';
import { CodeScapeLogo } from './components/CartoonIcons.tsx';
import { HomeScreen } from './components/HomeScreen.tsx';
import { LevelSelectScreen } from './components/LevelSelectScreen.tsx';
import { RoomScene } from './components/RoomScene.tsx';
import { LevelClearModal } from './components/LevelClearModal.tsx';
import { ModeHubScreen } from './components/ModeHubScreen.tsx';
import { SyntaxLibraryScreen } from './components/SyntaxLibraryScreen.tsx';
import { soundFX } from './utils/sound.ts';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('HOME');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [player, setPlayer] = useState<PlayerProfile>({
    id: 1,
    username: 'Agent Nova',
    avatarId: 'detective',
    tokens: 50,
    insights: 3,
    currentLevel: 1,
    soundEnabled: true,
  });
  const [levels, setLevels] = useState<LevelDef[]>(LEVELS);
  const [progress, setProgress] = useState<LevelProgressState[]>([]);
  const [debugProgress, setDebugProgress] = useState<ModeProgressState[]>([]);
  const [writeProgress, setWriteProgress] = useState<ModeProgressState[]>([]);
  const [learnedTopics, setLearnedTopics] = useState<string[]>([]);

  const [activeRoomId, setActiveRoomId] = useState<number>(1);
  const [roomSessionKey, setRoomSessionKey] = useState<number>(0);
  const [completionModal, setCompletionModal] = useState<CompletionResponse | null>(null);
  const [syntaxDrawerTopic, setSyntaxDrawerTopic] = useState<string | null>(null);
  const [showSyntaxDrawer, setShowSyntaxDrawer] = useState(false);

  const fetchGameState = useCallback(async () => {
    try {
      setErrorMsg(null);
      const [playerRes, levelsRes] = await Promise.all([
        fetch('/api/player'),
        fetch('/api/levels'),
      ]);
      if (!playerRes.ok || !levelsRes.ok) {
        throw new Error('Failed to load game data');
      }
      const playerData = await playerRes.json();
      const levelsData = await levelsRes.json();
      setPlayer(playerData.player);
      setProgress(playerData.progress);
      setDebugProgress(playerData.debugProgress ?? []);
      setWriteProgress(playerData.writeProgress ?? []);
      setLearnedTopics(playerData.learnedTopics ?? []);
      if (Array.isArray(levelsData.levels) && levelsData.levels.length > 0) {
        setLevels(levelsData.levels);
      }
      soundFX.setEnabled(Boolean(playerData.player.soundEnabled));
    } catch {
      setErrorMsg('Unable to connect to CodeScape server. Please retry.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGameState();
  }, [fetchGameState]);

  const handleUpdateProfile = async (updates: {
    username?: string;
    avatarId?: string;
    soundEnabled?: boolean;
  }) => {
    const res = await fetch('/api/player', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      const data = await res.json();
      setPlayer(data.player);
      soundFX.setEnabled(Boolean(data.player.soundEnabled));
    }
  };

  const handleDiscoverClue = async (levelId: number, clueId: string) => {
    const res = await fetch(`/api/levels/${levelId}/clues/${clueId}`, { method: 'POST' });
    const data = await res.json();
    if (data.player) setPlayer(data.player);
    if (data.levelProgress) {
      setProgress((prev) =>
        prev.map((p) => (p.levelId === levelId ? data.levelProgress : p))
      );
    }
    return {
      alreadyDiscovered: Boolean(data.alreadyDiscovered),
      tokensAwarded: Number(data.tokensAwarded ?? 0),
    };
  };

  const handleUseInsight = async (levelId: number) => {
    const res = await fetch('/api/hints/use', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ levelId }),
    });
    const data = await res.json();
    if (data.player) setPlayer(data.player);
    if (data.levelProgress) {
      setProgress((prev) =>
        prev.map((p) => (p.levelId === levelId ? data.levelProgress : p))
      );
    }
    return {
      success: Boolean(res.ok && data.success),
      error: data.error as string | undefined,
    };
  };

  const handleBuyInsights = async (pack: 'SINGLE' | 'BUNDLE') => {
    const res = await fetch('/api/hints/buy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pack }),
    });
    const data = await res.json();
    if (data.player) setPlayer(data.player);
    return {
      success: Boolean(res.ok && data.success),
      error: data.error as string | undefined,
    };
  };

  const handleToggleLearned = async (topicId: string) => {
    const res = await fetch(`/api/syntax/${topicId}/toggle`, { method: 'POST' });
    if (res.ok) {
      const data = await res.json();
      setLearnedTopics(data.learnedTopics ?? []);
    }
  };

  const handleResetProgress = async () => {
    const res = await fetch('/api/progress/reset', { method: 'POST' });
    if (res.ok) {
      const data = await res.json();
      setPlayer(data.player);
      setProgress(data.progress);
      setDebugProgress(data.debugProgress ?? []);
      setWriteProgress(data.writeProgress ?? []);
      setLearnedTopics(data.learnedTopics ?? []);
      setActiveRoomId(1);
    }
  };

  const handleUseModeInsight = async (mode: ChallengeMode, challengeId: string) => {
    const res = await fetch(`/api/modes/${mode}/hints/use`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ challengeId }),
    });
    const data = await res.json();
    if (data.player) setPlayer(data.player);
    if (data.modeProgress) {
      if (mode === 'DEBUG') setDebugProgress(data.modeProgress);
      else setWriteProgress(data.modeProgress);
    }
    return {
      success: Boolean(res.ok && data.success),
      error: data.error as string | undefined,
    };
  };

  const handleRoomSolved = (submission: SubmissionResponse, timeTakenSec: number) => {
    setPlayer(submission.player);
    const curProg = progress.find((p) => p.levelId === activeRoomId);
    if (submission.unlockedNextLevelId) {
      fetchGameState();
    }
    setCompletionModal({
      levelId: activeRoomId,
      timeTakenSec,
      tokensEarned: submission.tokensEarned,
      insightsUsed: curProg?.hintsUsed ?? 0,
      bonusBreakdown: submission.bonusBreakdown,
      unlockedNextLevelId: submission.unlockedNextLevelId ?? null,
      player: submission.player,
      progress,
    });
  };

  const handleEnterOpenDoor = async (timeTakenSec: number) => {
    const res = await fetch(`/api/levels/${activeRoomId}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ timeTakenSec }),
    });
    if (res.ok) {
      const data = (await res.json()) as CompletionResponse;
      setPlayer(data.player);
      setProgress(data.progress);
      setCompletionModal(data);
    }
  };

  const handleModeChallengeSolved = (submission: SubmissionResponse) => {
    setPlayer(submission.player);
    fetchGameState();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111827] flex flex-col items-center justify-center p-6 gap-6">
        <CodeScapeLogo size="lg" />
        <div className="w-64 h-4 bg-[#1F2937] border-[2.5px] border-[#FBBF24] rounded-full overflow-hidden">
          <div className="h-full bg-[#FBBF24] w-3/4 animate-pulse" />
        </div>
        <p className="text-sm font-bold text-[#E5E7EB]">Unlocking Escape Rooms...</p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-[#F7F1E5] flex flex-col items-center justify-center p-6 gap-4 text-center">
        <CodeScapeLogo size="md" />
        <div className="comic-card bg-white rounded-2xl p-6 max-w-md space-y-4">
          <h2 className="text-xl font-bold text-[#B91C1C]">Connection Interrupted</h2>
          <p className="text-sm text-[#44403C]">{errorMsg}</p>
          <button
            type="button"
            onClick={fetchGameState}
            className="comic-btn bg-[#5CE1E6] px-5 py-2 rounded-xl font-bold text-sm"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const activeLevelDef = levels.find((l) => l.id === activeRoomId) ?? levels[0];
  const activeLevelProgress: LevelProgressState =
    progress.find((p) => p.levelId === activeRoomId) ?? {
      levelId: activeRoomId,
      unlocked: activeRoomId === 1,
      completed: false,
      bestTimeSec: null,
      tokensAwarded: 0,
      hintsUsed: 0,
      revealedHints: [],
      discoveredClues: [],
    };

  return (
    <>
      {screen === 'HOME' && (
        <HomeScreen
          player={player}
          progress={progress}
          onOpenDebugMode={() => setScreen('DEBUG_HUB')}
          onOpenWriteCode={() => setScreen('WRITE_HUB')}
          onOpenSyntaxLibrary={() => setScreen('SYNTAX_LIBRARY')}
          onOpenLevelSelect={() => setScreen('LEVELS')}
          onQuickPlayRoom={(lvlId) => {
            setActiveRoomId(lvlId);
            setRoomSessionKey((k) => k + 1);
            setCompletionModal(null);
            setScreen('ROOM');
          }}
          onUpdateProfile={handleUpdateProfile}
          onBuyInsights={handleBuyInsights}
          onResetProgress={handleResetProgress}
        />
      )}

      {screen === 'LEVELS' && (
        <LevelSelectScreen
          levels={levels}
          progress={progress}
          player={player}
          onBackHome={() => setScreen('HOME')}
          onSelectLevel={(lvlId) => {
            setActiveRoomId(lvlId);
            setRoomSessionKey((k) => k + 1);
            setCompletionModal(null);
            setScreen('ROOM');
          }}
        />
      )}

      {screen === 'ROOM' && (
        <RoomScene
          key={`${activeRoomId}-${roomSessionKey}`}
          level={activeLevelDef}
          levelProgress={activeLevelProgress}
          player={player}
          onBackToLevels={() => {
            setCompletionModal(null);
            setScreen('LEVELS');
          }}
          onOpenSyntaxLibrary={(topicId) => {
            setSyntaxDrawerTopic(topicId ?? null);
            setShowSyntaxDrawer(true);
          }}
          onDiscoverClue={handleDiscoverClue}
          onUseInsight={handleUseInsight}
          onBuyInsights={handleBuyInsights}
          onLevelSolved={handleRoomSolved}
          onEnterOpenDoor={handleEnterOpenDoor}
        />
      )}

      {screen === 'DEBUG_HUB' && (
        <ModeHubScreen
          mode="DEBUG"
          challenges={DEBUG_CHALLENGES}
          modeProgress={debugProgress}
          player={player}
          onBackHome={() => setScreen('HOME')}
          onOpenSyntaxLibrary={(topicId) => {
            setSyntaxDrawerTopic(topicId ?? null);
            setShowSyntaxDrawer(true);
          }}
          onUseInsight={(challengeId) => handleUseModeInsight('DEBUG', challengeId)}
          onBuyInsights={handleBuyInsights}
          onChallengeSolved={handleModeChallengeSolved}
        />
      )}

      {screen === 'WRITE_HUB' && (
        <ModeHubScreen
          mode="WRITE_CODE"
          challenges={WRITE_CODE_CHALLENGES}
          modeProgress={writeProgress}
          player={player}
          onBackHome={() => setScreen('HOME')}
          onOpenSyntaxLibrary={(topicId) => {
            setSyntaxDrawerTopic(topicId ?? null);
            setShowSyntaxDrawer(true);
          }}
          onUseInsight={(challengeId) => handleUseModeInsight('WRITE_CODE', challengeId)}
          onBuyInsights={handleBuyInsights}
          onChallengeSolved={handleModeChallengeSolved}
        />
      )}

      {screen === 'SYNTAX_LIBRARY' && (
        <SyntaxLibraryScreen
          learnedTopics={learnedTopics}
          onClose={() => setScreen('HOME')}
          onToggleLearned={handleToggleLearned}
        />
      )}

      {/* Slide-over Syntax Library Drawer during challenges */}
      {showSyntaxDrawer && (
        <SyntaxLibraryScreen
          learnedTopics={learnedTopics}
          initialTopicId={syntaxDrawerTopic}
          isDrawer
          onClose={() => setShowSyntaxDrawer(false)}
          onToggleLearned={handleToggleLearned}
        />
      )}

      {/* Animated Level Clear Modal */}
      {completionModal && (
        <LevelClearModal
          completion={completionModal}
          hasNextLevel={completionModal.levelId < levels.length}
          onPlayAgain={() => {
            setCompletionModal(null);
            setRoomSessionKey((k) => k + 1);
          }}
          onGoHome={() => {
            setCompletionModal(null);
            setScreen('HOME');
          }}
          onNextLevel={() => {
            const nextId = completionModal.levelId + 1;
            setCompletionModal(null);
            if (nextId <= levels.length) {
              setActiveRoomId(nextId);
              setRoomSessionKey((k) => k + 1);
              setScreen('ROOM');
            } else {
              setScreen('LEVELS');
            }
          }}
        />
      )}
    </>
  );
}
