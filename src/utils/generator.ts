import { ColumnData, QuestionCell, TestConfig } from '../types';

/**
 * Generates a single random single-digit number (0-9).
 * Ensures adjacent digits aren't identical too frequently to mimic standard test sheets.
 */
export function generateRandomDigits(count: number): number[] {
  const digits: number[] = [];
  for (let i = 0; i < count; i++) {
    let num = Math.floor(Math.random() * 10);
    // Prevent 3 identical consecutive numbers
    if (i >= 2 && digits[i - 1] === num && digits[i - 2] === num) {
      num = (num + Math.floor(Math.random() * 8) + 1) % 10;
    }
    digits.push(num);
  }
  return digits;
}

/**
 * Generates initial test data based on user configuration.
 */
export function generateTestData(config: TestConfig): ColumnData[] {
  const columns: ColumnData[] = [];

  for (let colIdx = 0; colIdx < config.totalColumns; colIdx++) {
    const digits = generateRandomDigits(config.digitsPerColumn);
    const questions: QuestionCell[] = [];

    // Adjacent pairs
    const pairsCount = config.digitsPerColumn - 1;

    for (let pairIdx = 0; pairIdx < pairsCount; pairIdx++) {
      // Top digit is digits[pairIdx], bottom digit is digits[pairIdx + 1]
      const topValue = digits[pairIdx];
      const bottomValue = digits[pairIdx + 1];
      const correctAnswer = (topValue + bottomValue) % 10;

      questions.push({
        id: `col_${colIdx}_q_${pairIdx}`,
        topDigitIndex: pairIdx,
        bottomDigitIndex: pairIdx + 1,
        topValue,
        bottomValue,
        correctAnswer,
        userAnswer: null,
        isCorrect: null,
      });
    }

    columns.push({
      columnIndex: colIdx,
      digits,
      questions,
      completed: false,
      timeSpentSeconds: 0,
    });
  }

  return columns;
}
