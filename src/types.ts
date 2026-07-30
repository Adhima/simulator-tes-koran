export type TestType = 'pauli' | 'kraepelin'; // Pauli: top to bottom, Kraepelin: bottom to top

export type TestTheme = 'paper' | 'dark' | 'light' | 'cyber';

export interface TestConfig {
  testType: TestType;
  columnTimeSeconds: number; // e.g. 15, 30, 45, 60
  totalColumns: number; // e.g. 5, 10, 15, 20
  digitsPerColumn: number; // e.g. 25, 30, 40, 50 (number of digits in column, answers will be digitsPerColumn - 1)
  soundEnabled: boolean;
  theme: TestTheme;
  showOnScreenKeypad: boolean; // default false for PC keyboard experience
}

export interface QuestionCell {
  id: string;
  topDigitIndex: number;
  bottomDigitIndex: number;
  topValue: number;
  bottomValue: number;
  correctAnswer: number; // (topValue + bottomValue) % 10
  userAnswer: number | null; // null if skipped or not answered yet
  isCorrect: boolean | null;
  answeredAtTimestamp?: number;
}

export interface ColumnData {
  columnIndex: number;
  digits: number[]; // array of single digits e.g. [3, 8, 5, 2, ...]
  questions: QuestionCell[]; // array of adjacent sums
  completed: boolean;
  timeSpentSeconds: number;
}

export interface ColumnScore {
  columnIndex: number;
  totalQuestions: number;
  totalAnswered: number;
  totalCorrect: number;
  totalIncorrect: number;
  totalSkipped: number;
  accuracyPercentage: number;
}

export interface EvaluationResult {
  totalAnswered: number; // PANK / Speed
  totalCorrect: number;
  totalIncorrect: number;
  totalSkipped: number;
  overallAccuracy: number; // TIK / Ketelitian (%)
  avgPerColumn: number;
  maxPerColumn: number;
  minPerColumn: number;
  fluctuationRange: number; // JAG / Keajegan (Max - Min)
  fluctuationStdDev: number;
  enduranceTrend: 'Naik (Meningkat)' | 'Stabil (Konsisten)' | 'Turun (Kelelahan)'; // HUT
  enduranceSlope: number;
  speedCategory: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';
  accuracyCategory: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';
  consistencyCategory: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';
  overallScore: number; // 0 - 100
  overallGrade: 'Sangat Baik (A)' | 'Baik (B)' | 'Cukup (C)' | 'Kurang (D)';
  summaryText: string;
  adviceList: string[];
  columnScores: ColumnScore[];
}

export interface TestHistoryItem {
  id: string;
  timestamp: string;
  config: TestConfig;
  evaluation: EvaluationResult;
}
