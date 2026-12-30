import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import type { ChallengeMode, LevelProgressState, ModeProgressState, PlayerProfile } from '../src/types.ts';
import { LEVELS } from '../src/data/levels.ts';
import { DEBUG_CHALLENGES, WRITE_CODE_CHALLENGES } from '../src/data/modeChallenges.ts';

const DB_PATH = path.resolve(process.cwd(), 'codescape.db');
const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL DEFAULT 'Explorer',
    avatar_id TEXT NOT NULL DEFAULT 'detective',
    tokens INTEGER NOT NULL DEFAULT 50,
    insights INTEGER NOT NULL DEFAULT 3,
    current_level INTEGER NOT NULL DEFAULT 1,
    sound_enabled INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS level_progress (
    player_id INTEGER NOT NULL,
    level_id INTEGER NOT NULL,
    unlocked INTEGER NOT NULL DEFAULT 0,
    completed INTEGER NOT NULL DEFAULT 0,
    best_time_sec INTEGER,
    tokens_awarded INTEGER NOT NULL DEFAULT 0,
    hints_used INTEGER NOT NULL DEFAULT 0,
    revealed_hints TEXT NOT NULL DEFAULT '[]',
    discovered_clues TEXT NOT NULL DEFAULT '[]',
    completed_at TEXT,
    PRIMARY KEY (player_id, level_id)
  );

  CREATE TABLE IF NOT EXISTS challenge_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL,
    challenge_id TEXT NOT NULL,
    mode TEXT NOT NULL,
    passed INTEGER NOT NULL,
    execution_ms INTEGER NOT NULL,
    submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS learned_topics (
    player_id INTEGER NOT NULL,
    topic_id TEXT NOT NULL,
    learned_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (player_id, topic_id)
  );

  CREATE TABLE IF NOT EXISTS mode_progress (
    player_id INTEGER NOT NULL,
    mode TEXT NOT NULL,
    level_number INTEGER NOT NULL,
    challenge_id TEXT NOT NULL,
    unlocked INTEGER NOT NULL DEFAULT 0,
    completed INTEGER NOT NULL DEFAULT 0,
    tokens_awarded INTEGER NOT NULL DEFAULT 0,
    hints_used INTEGER NOT NULL DEFAULT 0,
    revealed_hints TEXT NOT NULL DEFAULT '[]',
    completed_at TEXT,
    PRIMARY KEY (player_id, mode, level_number)
  );
`);

export function ensureInitialized(): void {
  const existing = db.prepare('SELECT id FROM players WHERE id = 1').get() as { id: number } | undefined;
  if (!existing) {
    db.prepare(
      'INSERT INTO players (id, username, avatar_id, tokens, insights, current_level, sound_enabled) VALUES (1, ?, ?, 50, 3, 1, 1)'
    ).run('Agent Nova', 'detective');
  }

  const insertLvl = db.prepare(
    `INSERT OR IGNORE INTO level_progress (player_id, level_id, unlocked, completed, tokens_awarded, hints_used, revealed_hints, discovered_clues)
     VALUES (1, ?, ?, 0, 0, 0, '[]', '[]')`
  );
  for (const lvl of LEVELS) {
    insertLvl.run(lvl.id, lvl.id === 1 ? 1 : 0);
  }

  const insertModeLvl = db.prepare(
    `INSERT OR IGNORE INTO mode_progress (player_id, mode, level_number, challenge_id, unlocked, completed, tokens_awarded, hints_used, revealed_hints)
     VALUES (1, ?, ?, ?, ?, 0, 0, 0, '[]')`
  );
  for (const ch of DEBUG_CHALLENGES) {
    const num = ch.modeLevel ?? 1;
    insertModeLvl.run('DEBUG', num, ch.id, num === 1 ? 1 : 0);
  }
  for (const ch of WRITE_CODE_CHALLENGES) {
    const num = ch.modeLevel ?? 1;
    insertModeLvl.run('WRITE_CODE', num, ch.id, num === 1 ? 1 : 0);
  }

  db.exec(`
    UPDATE mode_progress
    SET unlocked = 1
    WHERE player_id = 1
      AND EXISTS (
        SELECT 1 FROM mode_progress prev
        WHERE prev.player_id = mode_progress.player_id
          AND prev.mode = mode_progress.mode
          AND prev.level_number = mode_progress.level_number - 1
          AND prev.completed = 1
      );
  `);
}

ensureInitialized();

export function getPlayer(): PlayerProfile {
  const row = db.prepare('SELECT * FROM players WHERE id = 1').get() as {
    id: number;
    username: string;
    avatar_id: string;
    tokens: number;
    insights: number;
    current_level: number;
    sound_enabled: number;
  };
  return {
    id: row.id,
    username: row.username,
    avatarId: row.avatar_id,
    tokens: row.tokens,
    insights: row.insights,
    currentLevel: row.current_level,
    soundEnabled: row.sound_enabled === 1,
  };
}

export function updatePlayerSettings(updates: {
  username?: string;
  avatarId?: string;
  soundEnabled?: boolean;
}): PlayerProfile {
  const cur = getPlayer();
  const username = updates.username !== undefined ? updates.username.trim().slice(0, 24) || cur.username : cur.username;
  const avatarId = updates.avatarId ?? cur.avatarId;
  const soundEnabled = updates.soundEnabled !== undefined ? (updates.soundEnabled ? 1 : 0) : (cur.soundEnabled ? 1 : 0);

  db.prepare('UPDATE players SET username = ?, avatar_id = ?, sound_enabled = ? WHERE id = 1').run(
    username,
    avatarId,
    soundEnabled
  );
  return getPlayer();
}

export function getAllLevelProgress(): LevelProgressState[] {
  const rows = db.prepare('SELECT * FROM level_progress WHERE player_id = 1 ORDER BY level_id ASC').all() as Array<{
    level_id: number;
    unlocked: number;
    completed: number;
    best_time_sec: number | null;
    tokens_awarded: number;
    hints_used: number;
    revealed_hints: string;
    discovered_clues: string;
  }>;

  return rows.map((r) => ({
    levelId: r.level_id,
    unlocked: r.unlocked === 1,
    completed: r.completed === 1,
    bestTimeSec: r.best_time_sec,
    tokensAwarded: r.tokens_awarded,
    hintsUsed: r.hints_used,
    revealedHints: JSON.parse(r.revealed_hints) as number[],
    discoveredClues: JSON.parse(r.discovered_clues) as string[],
  }));
}

export function getLevelProgress(levelId: number): LevelProgressState {
  const row = db.prepare('SELECT * FROM level_progress WHERE player_id = 1 AND level_id = ?').get(levelId) as {
    level_id: number;
    unlocked: number;
    completed: number;
    best_time_sec: number | null;
    tokens_awarded: number;
    hints_used: number;
    revealed_hints: string;
    discovered_clues: string;
  };
  return {
    levelId: row.level_id,
    unlocked: row.unlocked === 1,
    completed: row.completed === 1,
    bestTimeSec: row.best_time_sec,
    tokensAwarded: row.tokens_awarded,
    hintsUsed: row.hints_used,
    revealedHints: JSON.parse(row.revealed_hints) as number[],
    discoveredClues: JSON.parse(row.discovered_clues) as string[],
  };
}

export function recordClueDiscovery(levelId: number, clueId: string): {
  alreadyDiscovered: boolean;
  tokensAwarded: number;
  player: PlayerProfile;
  levelProgress: LevelProgressState;
} {
  const lp = getLevelProgress(levelId);
  if (lp.discoveredClues.includes(clueId)) {
    return {
      alreadyDiscovered: true,
      tokensAwarded: 0,
      player: getPlayer(),
      levelProgress: lp,
    };
  }
  const updated = [...lp.discoveredClues, clueId];
  db.prepare('UPDATE level_progress SET discovered_clues = ? WHERE player_id = 1 AND level_id = ?').run(
    JSON.stringify(updated),
    levelId
  );
  db.prepare('UPDATE players SET tokens = tokens + 5 WHERE id = 1').run();
  return {
    alreadyDiscovered: false,
    tokensAwarded: 5,
    player: getPlayer(),
    levelProgress: getLevelProgress(levelId),
  };
}

export function useInsightForLevel(levelId: number): {
  success: boolean;
  error?: string;
  hintIndex: number;
  hintText: string;
  player: PlayerProfile;
  levelProgress: LevelProgressState;
} {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level) {
    return {
      success: false,
      error: 'Level not found',
      hintIndex: -1,
      hintText: '',
      player: getPlayer(),
      levelProgress: getLevelProgress(levelId),
    };
  }

  const lp = getLevelProgress(levelId);
  const nextIndex = lp.revealedHints.length;
  if (nextIndex >= level.challenge.hints.length) {
    return {
      success: false,
      error: 'All 3 Insights for this level have already been revealed.',
      hintIndex: nextIndex - 1,
      hintText: level.challenge.hints[level.challenge.hints.length - 1],
      player: getPlayer(),
      levelProgress: lp,
    };
  }

  const player = getPlayer();
  if (player.insights <= 0) {
    return {
      success: false,
      error: 'No Insights remaining! Purchase more with Tokens or replay a cleared room.',
      hintIndex: -1,
      hintText: '',
      player,
      levelProgress: lp,
    };
  }

  const updatedHints = [...lp.revealedHints, nextIndex];
  db.prepare('UPDATE players SET insights = insights - 1 WHERE id = 1').run();
  db.prepare(
    'UPDATE level_progress SET hints_used = hints_used + 1, revealed_hints = ? WHERE player_id = 1 AND level_id = ?'
  ).run(JSON.stringify(updatedHints), levelId);

  return {
    success: true,
    hintIndex: nextIndex,
    hintText: level.challenge.hints[nextIndex],
    player: getPlayer(),
    levelProgress: getLevelProgress(levelId),
  };
}

export function purchaseInsights(pack: 'SINGLE' | 'BUNDLE'): {
  success: boolean;
  error?: string;
  player: PlayerProfile;
} {
  const cost = pack === 'BUNDLE' ? 60 : 25;
  const amount = pack === 'BUNDLE' ? 3 : 1;
  const player = getPlayer();
  if (player.tokens < cost) {
    return {
      success: false,
      error: `Need ${cost} Tokens (you have ${player.tokens}).`,
      player,
    };
  }
  db.prepare('UPDATE players SET tokens = tokens - ?, insights = insights + ? WHERE id = 1').run(cost, amount);
  return { success: true, player: getPlayer() };
}

export function recordChallengeAttempt(challengeId: string, mode: string, passed: boolean, executionMs: number): void {
  db.prepare(
    'INSERT INTO challenge_history (player_id, challenge_id, mode, passed, execution_ms) VALUES (1, ?, ?, ?, ?)'
  ).run(challengeId, mode, passed ? 1 : 0, executionMs);
}

export function completeLevelAndReward(levelId: number, timeTakenSec: number): {
  levelId: number;
  timeTakenSec: number;
  tokensEarned: number;
  insightsUsed: number;
  bonusBreakdown: {
    base: number;
    speedBonus: number;
    noHintBonus: number;
    alreadyCompleted: boolean;
  };
  unlockedNextLevelId: number | null;
  player: PlayerProfile;
  progress: LevelProgressState[];
} {
  const level = LEVELS.find((l) => l.id === levelId)!;
  const lp = getLevelProgress(levelId);
  const alreadyCompleted = lp.completed;

  let base = 0;
  let speedBonus = 0;
  let noHintBonus = 0;

  if (!alreadyCompleted) {
    base = level.baseTokens;
    speedBonus = timeTakenSec <= level.timeLimitSec ? 15 : 0;
    noHintBonus = lp.hintsUsed === 0 ? 15 : 0;
  } else {
    // Modest replay reward so players can still earn Tokens to buy Insights without exploiting duplicate full rewards
    base = 10;
  }

  const totalEarned = base + speedBonus + noHintBonus;
  const newBestTime = lp.bestTimeSec === null ? timeTakenSec : Math.min(lp.bestTimeSec, timeTakenSec);

  db.prepare(
    `UPDATE level_progress
     SET completed = 1,
         best_time_sec = ?,
         tokens_awarded = tokens_awarded + ?,
         completed_at = COALESCE(completed_at, CURRENT_TIMESTAMP)
     WHERE player_id = 1 AND level_id = ?`
  ).run(newBestTime, totalEarned, levelId);

  let unlockedNextLevelId: number | null = null;
  const nextLevel = LEVELS.find((l) => l.id === levelId + 1);
  if (nextLevel) {
    db.prepare('UPDATE level_progress SET unlocked = 1 WHERE player_id = 1 AND level_id = ?').run(nextLevel.id);
    unlockedNextLevelId = nextLevel.id;
  }

  const curPlayer = getPlayer();
  const nextCurrentLevel = unlockedNextLevelId && unlockedNextLevelId > curPlayer.currentLevel
    ? unlockedNextLevelId
    : curPlayer.currentLevel;

  db.prepare('UPDATE players SET tokens = tokens + ?, current_level = ? WHERE id = 1').run(
    totalEarned,
    nextCurrentLevel
  );

  return {
    levelId,
    timeTakenSec,
    tokensEarned: totalEarned,
    insightsUsed: lp.hintsUsed,
    bonusBreakdown: { base, speedBonus, noHintBonus, alreadyCompleted },
    unlockedNextLevelId,
    player: getPlayer(),
    progress: getAllLevelProgress(),
  };
}

export function getLearnedTopicIds(): string[] {
  const rows = db.prepare('SELECT topic_id FROM learned_topics WHERE player_id = 1').all() as Array<{ topic_id: string }>;
  return rows.map((r) => r.topic_id);
}

export function toggleTopicLearned(topicId: string): string[] {
  const existing = db
    .prepare('SELECT topic_id FROM learned_topics WHERE player_id = 1 AND topic_id = ?')
    .get(topicId);
  if (existing) {
    db.prepare('DELETE FROM learned_topics WHERE player_id = 1 AND topic_id = ?').run(topicId);
  } else {
    db.prepare('INSERT INTO learned_topics (player_id, topic_id) VALUES (1, ?)').run(topicId);
  }
  return getLearnedTopicIds();
}

export function getChallengeHistory(limit = 30) {
  return db
    .prepare('SELECT id, challenge_id as challengeId, mode, passed, execution_ms as executionMs, submitted_at as submittedAt FROM challenge_history WHERE player_id = 1 ORDER BY id DESC LIMIT ?')
    .all(limit);
}

export function getModeProgress(mode: ChallengeMode): ModeProgressState[] {
  const rows = db
    .prepare('SELECT * FROM mode_progress WHERE player_id = 1 AND mode = ? ORDER BY level_number ASC')
    .all(mode) as Array<{
    mode: string;
    level_number: number;
    challenge_id: string;
    unlocked: number;
    completed: number;
    tokens_awarded: number;
    hints_used: number;
    revealed_hints: string;
  }>;

  return rows.map((r) => ({
    mode: r.mode as ChallengeMode,
    levelNumber: r.level_number,
    challengeId: r.challenge_id,
    unlocked: r.unlocked === 1,
    completed: r.completed === 1,
    tokensAwarded: r.tokens_awarded,
    hintsUsed: r.hints_used,
    revealedHints: JSON.parse(r.revealed_hints) as number[],
  }));
}

export function useInsightForModeChallenge(
  mode: ChallengeMode,
  challengeId: string
): {
  success: boolean;
  error?: string;
  hintIndex: number;
  hintText: string;
  player: PlayerProfile;
  modeProgress: ModeProgressState[];
} {
  const pool = mode === 'DEBUG' ? DEBUG_CHALLENGES : WRITE_CODE_CHALLENGES;
  const challenge = pool.find((c) => c.id === challengeId);
  if (!challenge) {
    return {
      success: false,
      error: 'Challenge not found',
      hintIndex: -1,
      hintText: '',
      player: getPlayer(),
      modeProgress: getModeProgress(mode),
    };
  }

  const list = getModeProgress(mode);
  const mp = list.find((m) => m.challengeId === challengeId);
  if (!mp) {
    return {
      success: false,
      error: 'Mode progress record not found',
      hintIndex: -1,
      hintText: '',
      player: getPlayer(),
      modeProgress: list,
    };
  }

  const nextIndex = mp.revealedHints.length;
  if (nextIndex >= challenge.hints.length) {
    return {
      success: false,
      error: 'All 3 Insights for this level have already been revealed.',
      hintIndex: nextIndex - 1,
      hintText: challenge.hints[challenge.hints.length - 1],
      player: getPlayer(),
      modeProgress: list,
    };
  }

  const player = getPlayer();
  if (player.insights <= 0) {
    return {
      success: false,
      error: 'No Insights remaining! Purchase more with Tokens or replay a cleared level.',
      hintIndex: -1,
      hintText: '',
      player,
      modeProgress: list,
    };
  }

  const updatedHints = [...mp.revealedHints, nextIndex];
  db.prepare('UPDATE players SET insights = insights - 1 WHERE id = 1').run();
  db.prepare(
    'UPDATE mode_progress SET hints_used = hints_used + 1, revealed_hints = ? WHERE player_id = 1 AND mode = ? AND challenge_id = ?'
  ).run(JSON.stringify(updatedHints), mode, challengeId);

  return {
    success: true,
    hintIndex: nextIndex,
    hintText: challenge.hints[nextIndex],
    player: getPlayer(),
    modeProgress: getModeProgress(mode),
  };
}

export function completeModeChallengeAndReward(
  mode: ChallengeMode,
  challengeId: string
): {
  tokensEarned: number;
  bonusBreakdown: {
    base: number;
    speedBonus: number;
    noHintBonus: number;
    alreadyCompleted: boolean;
  };
  unlockedNextLevelNumber: number | null;
  player: PlayerProfile;
  modeProgress: ModeProgressState[];
} {
  const pool = mode === 'DEBUG' ? DEBUG_CHALLENGES : WRITE_CODE_CHALLENGES;
  const challenge = pool.find((c) => c.id === challengeId)!;
  const list = getModeProgress(mode);
  const mp = list.find((m) => m.challengeId === challengeId)!;
  const alreadyCompleted = mp.completed;

  const base = alreadyCompleted ? 10 : challenge.tokenReward;
  const noHintBonus = !alreadyCompleted && mp.hintsUsed === 0 ? 10 : 0;
  const totalEarned = base + noHintBonus;

  db.prepare(
    `UPDATE mode_progress
     SET completed = 1,
         tokens_awarded = tokens_awarded + ?,
         completed_at = COALESCE(completed_at, CURRENT_TIMESTAMP)
     WHERE player_id = 1 AND mode = ? AND challenge_id = ?`
  ).run(totalEarned, mode, challengeId);

  let unlockedNextLevelNumber: number | null = null;
  const curNum = challenge.modeLevel ?? mp.levelNumber;
  const nextCh = pool.find((c) => (c.modeLevel ?? 0) === curNum + 1);
  if (nextCh) {
    db.prepare(
      'UPDATE mode_progress SET unlocked = 1 WHERE player_id = 1 AND mode = ? AND level_number = ?'
    ).run(mode, curNum + 1);
    unlockedNextLevelNumber = curNum + 1;
  }

  db.prepare('UPDATE players SET tokens = tokens + ? WHERE id = 1').run(totalEarned);

  return {
    tokensEarned: totalEarned,
    bonusBreakdown: {
      base,
      speedBonus: 0,
      noHintBonus,
      alreadyCompleted,
    },
    unlockedNextLevelNumber,
    player: getPlayer(),
    modeProgress: getModeProgress(mode),
  };
}

export function resetAllProgress(): {
  player: PlayerProfile;
  progress: LevelProgressState[];
  debugProgress: ModeProgressState[];
  writeProgress: ModeProgressState[];
  learnedTopics: string[];
} {
  db.exec(`
    DELETE FROM level_progress WHERE player_id = 1;
    DELETE FROM mode_progress WHERE player_id = 1;
    DELETE FROM challenge_history WHERE player_id = 1;
    DELETE FROM learned_topics WHERE player_id = 1;
    UPDATE players SET tokens = 50, insights = 3, current_level = 1 WHERE id = 1;
  `);
  ensureInitialized();
  return {
    player: getPlayer(),
    progress: getAllLevelProgress(),
    debugProgress: getModeProgress('DEBUG'),
    writeProgress: getModeProgress('WRITE_CODE'),
    learnedTopics: [],
  };
}
