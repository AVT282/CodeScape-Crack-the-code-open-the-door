export type Difficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type ChallengeMode = 'DEBUG' | 'WRITE_CODE';
export type GameScreen =
  | 'SPLASH'
  | 'HOME'
  | 'LEVELS'
  | 'ROOM'
  | 'DEBUG_HUB'
  | 'WRITE_HUB'
  | 'SYNTAX_LIBRARY';

export interface RoomPalette {
  wall: string;
  wallSecondary: string;
  floor: string;
  floorLine: string;
  trim: string;
  door: string;
  doorFrame: string;
  accent: string;
}

export type RoomObjectKind =
  | 'BOOK'
  | 'DRAWER'
  | 'NOTE'
  | 'COMPUTER'
  | 'PAINTING'
  | 'SAFE'
  | 'FLASK'
  | 'CLOCK'
  | 'CHEST'
  | 'PHONE'
  | 'LAMP'
  | 'PLAQUE'
  | 'CHALKBOARD'
  | 'CABINET'
  | 'RADIO'
  | 'TELESCOPE'
  | 'COMPASS'
  | 'VALVE'
  | 'SCROLL'
  | 'CRUSHED_PAPER'
  | 'TERMINAL';

export interface RoomObjectDef {
  id: string;
  name: string;
  kind: RoomObjectKind;
  /** Percentage position (0-100) inside the room stage */
  x: number;
  y: number;
  width: number;
  height: number;
  inspectionTitle: string;
  inspectionText: string;
  clueTitle?: string;
  clueText?: string;
  codeSnippet?: string;
  opensContainer?: boolean;
  isTerminal?: boolean;
  requiresClueId?: string;
  lockedMessage?: string;
}

export interface TestCaseDef {
  id: string;
  label: string;
  args: unknown[];
  expected: unknown;
  isExample?: boolean;
}

export interface JavaChallengeDef {
  id: string;
  levelId?: number;
  modeLevel?: number;
  title: string;
  mode: ChallengeMode;
  difficulty: Difficulty;
  category: string;
  bugType?: string;
  symptom?: string;
  constraints?: string[];
  problemStatement: string;
  className: string;
  methodName: string;
  returnType: string;
  paramTypes: string[];
  starterCode: string;
  hints: [string, string, string];
  relatedTopicId: string;
  testCases: TestCaseDef[];
  tokenReward: number;
}

export interface LevelDef {
  id: number;
  title: string;
  environment: string;
  difficulty: Difficulty;
  mode: ChallengeMode;
  timeLimitSec: number;
  baseTokens: number;
  exitCode?: string;
  keypadChars?: string[];
  storyIntro: string;
  mysterySummary: string;
  doorStyle: 'WOOD' | 'METAL' | 'ORNATE' | 'STONE' | 'GLASS';
  palette: RoomPalette;
  roomObjects: RoomObjectDef[];
  challenge: JavaChallengeDef;
}

export interface LevelProgressState {
  levelId: number;
  unlocked: boolean;
  completed: boolean;
  bestTimeSec: number | null;
  tokensAwarded: number;
  hintsUsed: number;
  revealedHints: number[];
  discoveredClues: string[];
}

export interface ModeProgressState {
  mode: ChallengeMode;
  levelNumber: number;
  challengeId: string;
  unlocked: boolean;
  completed: boolean;
  tokensAwarded: number;
  hintsUsed: number;
  revealedHints: number[];
}

export interface PlayerProfile {
  id: number;
  username: string;
  avatarId: string;
  tokens: number;
  insights: number;
  currentLevel: number;
  soundEnabled: boolean;
}

export interface SyntaxTopicDef {
  id: string;
  category: string;
  title: string;
  summary: string;
  explanation: string;
  syntax: string;
  exampleCode: string;
  expectedOutput: string;
  commonMistakes: string[];
}

export interface CompileErrorItem {
  line: number;
  column: number;
  message: string;
}

export interface TestCaseResult {
  testId: string;
  label: string;
  passed: boolean;
  inputDisplay: string;
  expectedDisplay: string;
  actualDisplay: string;
  error?: string;
}

export interface ExecutionResponse {
  compiled: boolean;
  compileErrors: CompileErrorItem[];
  runtimeError?: string;
  stdout: string;
  testResults: TestCaseResult[];
  allPassed: boolean;
  executionTimeMs: number;
  securityBlocked?: boolean;
}

export interface SubmissionResponse extends ExecutionResponse {
  tokensEarned: number;
  bonusBreakdown: {
    base: number;
    speedBonus: number;
    noHintBonus: number;
    alreadyCompleted: boolean;
  };
  player: PlayerProfile;
  unlockedNextLevelId?: number;
}

export interface CompletionResponse {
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
}
