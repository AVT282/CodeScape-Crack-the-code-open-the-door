import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ChallengeMode } from './src/types.ts';
import { LEVELS } from './src/data/levels.ts';
import { DEBUG_CHALLENGES, WRITE_CODE_CHALLENGES } from './src/data/modeChallenges.ts';
import { DEBUG_ROOMS } from './src/data/debugRooms.ts';
import { SYNTAX_LIBRARY_TOPICS } from './src/data/syntaxLibrary.ts';
import { executeJavaChallenge } from './server/javaEngine.ts';
import {
  completeLevelAndReward,
  completeModeChallengeAndReward,
  getAllLevelProgress,
  getChallengeHistory,
  getLearnedTopicIds,
  getModeProgress,
  getPlayer,
  purchaseInsights,
  recordChallengeAttempt,
  recordClueDiscovery,
  resetAllProgress,
  toggleTopicLearned,
  updatePlayerSettings,
  useInsightForLevel,
  useInsightForModeChallenge,
} from './server/db.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Player & Progress
  app.get('/api/player', (_req, res) => {
    res.json({
      player: getPlayer(),
      progress: getAllLevelProgress(),
      debugProgress: getModeProgress('DEBUG'),
      writeProgress: getModeProgress('WRITE_CODE'),
      learnedTopics: getLearnedTopicIds(),
      history: getChallengeHistory(20),
    });
  });

  app.put('/api/player', (req, res) => {
    const { username, avatarId, soundEnabled } = req.body ?? {};
    const player = updatePlayerSettings({ username, avatarId, soundEnabled });
    res.json({ player });
  });

  // Levels
  app.get('/api/levels', (_req, res) => {
    res.json({
      levels: LEVELS,
      progress: getAllLevelProgress(),
    });
  });

  app.get('/api/levels/:id', (req, res) => {
    const id = Number(req.params.id);
    const level = LEVELS.find((l) => l.id === id);
    if (!level) {
      res.status(404).json({ error: 'Level not found' });
      return;
    }
    const allProg = getAllLevelProgress();
    const prog = allProg.find((p) => p.levelId === id);
    res.json({ level, progress: prog });
  });

  app.post('/api/levels/:id/clues/:clueId', (req, res) => {
    const id = Number(req.params.id);
    const { clueId } = req.params;
    const level = LEVELS.find((l) => l.id === id);
    if (!level) {
      res.status(404).json({ error: 'Level not found' });
      return;
    }
    const result = recordClueDiscovery(id, clueId);
    res.json(result);
  });

  // Code Execution (Run without marking level complete)
  app.post('/api/execute', (req, res) => {
    const { levelId, code } = req.body ?? {};
    if (typeof code !== 'string') {
      res.status(400).json({ error: 'Source code is required' });
      return;
    }
    const level = LEVELS.find((l) => l.id === Number(levelId));
    if (!level) {
      res.status(404).json({ error: 'Challenge not found' });
      return;
    }
    const result = executeJavaChallenge(
      code,
      level.challenge.className,
      level.challenge.methodName,
      level.challenge.testCases
    );
    res.json(result);
  });

  // Code Submission (Runs ALL test cases & records attempt)
  app.post('/api/submit', (req, res) => {
    const { levelId, code, timeTakenSec } = req.body ?? {};
    if (typeof code !== 'string') {
      res.status(400).json({ error: 'Source code is required' });
      return;
    }
    const level = LEVELS.find((l) => l.id === Number(levelId));
    if (!level) {
      res.status(404).json({ error: 'Challenge not found' });
      return;
    }
    const execResult = executeJavaChallenge(
      code,
      level.challenge.className,
      level.challenge.methodName,
      level.challenge.testCases
    );
    recordChallengeAttempt(
      level.challenge.id,
      level.challenge.mode,
      execResult.allPassed,
      execResult.executionTimeMs
    );

    if (!execResult.allPassed) {
      res.json({
        ...execResult,
        tokensEarned: 0,
        bonusBreakdown: { base: 0, speedBonus: 0, noHintBonus: 0, alreadyCompleted: false },
        player: getPlayer(),
      });
      return;
    }

    const completion = completeLevelAndReward(level.id, Number(timeTakenSec) || 60);
    res.json({
      ...execResult,
      tokensEarned: completion.tokensEarned,
      bonusBreakdown: completion.bonusBreakdown,
      player: completion.player,
      unlockedNextLevelId: completion.unlockedNextLevelId ?? undefined,
      progress: completion.progress,
    });
  });

  // Explicit level completion endpoint
  app.post('/api/levels/:id/complete', (req, res) => {
    const id = Number(req.params.id);
    const { timeTakenSec } = req.body ?? {};
    const level = LEVELS.find((l) => l.id === id);
    if (!level) {
      res.status(404).json({ error: 'Level not found' });
      return;
    }
    const result = completeLevelAndReward(id, Number(timeTakenSec) || 60);
    res.json(result);
  });

  // Insights (Hints)
  app.post('/api/hints/use', (req, res) => {
    const { levelId } = req.body ?? {};
    const result = useInsightForLevel(Number(levelId));
    if (!result.success) {
      res.status(400).json(result);
      return;
    }
    res.json(result);
  });

  app.post('/api/hints/buy', (req, res) => {
    const pack = req.body?.pack === 'BUNDLE' ? 'BUNDLE' : 'SINGLE';
    const result = purchaseInsights(pack);
    if (!result.success) {
      res.status(400).json(result);
      return;
    }
    res.json(result);
  });

  // Standalone Mode Challenges (20 Debug Mode + 20 Write Code Mode)
  const parseModeParam = (raw: string): ChallengeMode | null => {
    const up = raw.toUpperCase();
    if (up === 'DEBUG' || up === 'WRITE_CODE') return up;
    return null;
  };

  app.get('/api/modes/:mode', (req, res) => {
    const mode = parseModeParam(req.params.mode);
    if (!mode) {
      res.status(400).json({ error: 'Invalid mode' });
      return;
    }
    const challenges = mode === 'DEBUG' ? DEBUG_CHALLENGES : WRITE_CODE_CHALLENGES;
    res.json({
      mode,
      challenges,
      progress: getModeProgress(mode),
    });
  });

  app.post('/api/modes/:mode/execute', (req, res) => {
    const mode = parseModeParam(req.params.mode);
    if (!mode) {
      res.status(400).json({ error: 'Invalid mode' });
      return;
    }
    const { challengeId, code } = req.body ?? {};
    if (typeof code !== 'string') {
      res.status(400).json({ error: 'Source code is required' });
      return;
    }
    const pool = mode === 'DEBUG' ? DEBUG_CHALLENGES : WRITE_CODE_CHALLENGES;
    const challenge = pool.find((c) => c.id === challengeId);
    if (!challenge) {
      res.status(404).json({ error: 'Mode challenge not found' });
      return;
    }
    const result = executeJavaChallenge(
      code,
      challenge.className,
      challenge.methodName,
      challenge.testCases
    );
    res.json(result);
  });

  app.post('/api/modes/:mode/submit', (req, res) => {
    const mode = parseModeParam(req.params.mode);
    if (!mode) {
      res.status(400).json({ error: 'Invalid mode' });
      return;
    }
    const { challengeId, code } = req.body ?? {};
    if (typeof code !== 'string') {
      res.status(400).json({ error: 'Source code is required' });
      return;
    }
    const pool = mode === 'DEBUG' ? DEBUG_CHALLENGES : WRITE_CODE_CHALLENGES;
    const challenge = pool.find((c) => c.id === challengeId);
    if (!challenge) {
      res.status(404).json({ error: 'Mode challenge not found' });
      return;
    }
    const execResult = executeJavaChallenge(
      code,
      challenge.className,
      challenge.methodName,
      challenge.testCases
    );
    recordChallengeAttempt(
      challenge.id,
      mode,
      execResult.allPassed,
      execResult.executionTimeMs
    );

    if (!execResult.allPassed) {
      res.json({
        ...execResult,
        tokensEarned: 0,
        bonusBreakdown: { base: 0, speedBonus: 0, noHintBonus: 0, alreadyCompleted: false },
        player: getPlayer(),
      });
      return;
    }

    const completion = completeModeChallengeAndReward(mode, challenge.id);
    res.json({
      ...execResult,
      tokensEarned: completion.tokensEarned,
      bonusBreakdown: completion.bonusBreakdown,
      player: completion.player,
      unlockedNextLevelId: completion.unlockedNextLevelNumber ?? undefined,
      modeProgress: completion.modeProgress,
    });
  });

  app.post('/api/modes/DEBUG/solve-room', (req, res) => {
    const { challengeId, answer } = req.body ?? {};
    if (typeof answer !== 'string' || answer.trim().length === 0) {
      res.status(400).json({ error: 'Please enter the missing character or operation.' });
      return;
    }
    const room = DEBUG_ROOMS.find((r) => r.challengeId === challengeId);
    const challenge = DEBUG_CHALLENGES.find((c) => c.id === challengeId);
    if (!room || !challenge) {
      res.status(404).json({ error: 'Debug room not found' });
      return;
    }

    let fix = answer.trim().replace(/[\r\n]/g, '');
    if (room.codeBefore.endsWith('.') && fix.startsWith('.')) {
      fix = fix.slice(1);
    }
    if (room.fullCodeTemplate.includes('{{FIX}}.') && fix.endsWith('.')) {
      fix = fix.slice(0, -1);
    }
    if (room.fullCodeTemplate.includes('{{FIX}}()') && fix.endsWith('()')) {
      fix = fix.slice(0, -2);
    }
    if (room.fullCodeTemplate.includes('{{FIX}};') && fix.endsWith(';')) {
      fix = fix.slice(0, -1);
    }
    if (fix.length > 40) {
      res.status(400).json({ error: 'Enter only the missing character, keyword, or operation.' });
      return;
    }

    const assembledCode = room.fullCodeTemplate.replace('{{FIX}}', fix);
    const execResult = executeJavaChallenge(
      assembledCode,
      challenge.className,
      challenge.methodName,
      challenge.testCases
    );
    recordChallengeAttempt(
      challenge.id,
      'DEBUG',
      execResult.allPassed,
      execResult.executionTimeMs
    );

    if (!execResult.allPassed) {
      res.json({
        ...execResult,
        tokensEarned: 0,
        bonusBreakdown: { base: 0, speedBonus: 0, noHintBonus: 0, alreadyCompleted: false },
        player: getPlayer(),
      });
      return;
    }

    const completion = completeModeChallengeAndReward('DEBUG', challenge.id);
    res.json({
      ...execResult,
      tokensEarned: completion.tokensEarned,
      bonusBreakdown: completion.bonusBreakdown,
      player: completion.player,
      unlockedNextLevelId: completion.unlockedNextLevelNumber ?? undefined,
      modeProgress: completion.modeProgress,
    });
  });

  app.post('/api/modes/:mode/hints/use', (req, res) => {
    const mode = parseModeParam(req.params.mode);
    if (!mode) {
      res.status(400).json({ error: 'Invalid mode' });
      return;
    }
    const { challengeId } = req.body ?? {};
    const result = useInsightForModeChallenge(mode, String(challengeId ?? ''));
    if (!result.success) {
      res.status(400).json(result);
      return;
    }
    res.json(result);
  });

  // Syntax Library
  app.get('/api/syntax', (_req, res) => {
    res.json({
      topics: SYNTAX_LIBRARY_TOPICS,
      learnedTopics: getLearnedTopicIds(),
    });
  });

  app.post('/api/syntax/:topicId/toggle', (req, res) => {
    const { topicId } = req.params;
    const learnedTopics = toggleTopicLearned(topicId);
    res.json({ learnedTopics });
  });

  // Progress Reset
  app.post('/api/progress/reset', (_req, res) => {
    res.json(resetAllProgress());
  });

  // Vite Dev Middleware or Static Production Build
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CodeScape server running on http://localhost:${PORT}`);
  });
}

startServer();
