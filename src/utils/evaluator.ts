import { ColumnData, ColumnScore, EvaluationResult } from '../types';

export function calculateTestResults(columns: ColumnData[]): EvaluationResult {
  let totalAnswered = 0;
  let totalCorrect = 0;
  let totalIncorrect = 0;
  let totalSkipped = 0;

  const columnScores: ColumnScore[] = columns.map((col) => {
    let colCorrect = 0;
    let colIncorrect = 0;
    let colAnswered = 0;
    let colSkipped = 0;

    col.questions.forEach((q) => {
      if (q.userAnswer !== null) {
        colAnswered++;
        if (q.isCorrect) {
          colCorrect++;
        } else {
          colIncorrect++;
        }
      } else {
        // If question was reached or column completed, count as skipped
        colSkipped++;
      }
    });

    totalAnswered += colAnswered;
    totalCorrect += colCorrect;
    totalIncorrect += colIncorrect;
    totalSkipped += colSkipped;

    const accuracyPct = colAnswered > 0 ? (colCorrect / colAnswered) * 100 : 0;

    return {
      columnIndex: col.columnIndex,
      totalQuestions: col.questions.length,
      totalAnswered: colAnswered,
      totalCorrect: colCorrect,
      totalIncorrect: colIncorrect,
      totalSkipped: colSkipped,
      accuracyPercentage: Math.round(accuracyPct * 10) / 10,
    };
  });

  const overallAccuracy = totalAnswered > 0 ? (totalCorrect / totalAnswered) * 100 : 0;
  const answeredPerCol = columnScores.map((c) => c.totalAnswered);

  const avgPerColumn = columnScores.length > 0
    ? Math.round((totalAnswered / columnScores.length) * 10) / 10
    : 0;
  const maxPerColumn = answeredPerCol.length > 0 ? Math.max(...answeredPerCol) : 0;
  const minPerColumn = answeredPerCol.length > 0 ? Math.min(...answeredPerCol) : 0;
  const fluctuationRange = maxPerColumn - minPerColumn;

  // Standard deviation calculation
  const variance = answeredPerCol.length > 0
    ? answeredPerCol.reduce((acc, val) => acc + Math.pow(val - avgPerColumn, 2), 0) / answeredPerCol.length
    : 0;
  const fluctuationStdDev = Math.round(Math.sqrt(variance) * 10) / 10;

  // Endurance Trend (First 30% vs Last 30% columns)
  const chunkSize = Math.max(1, Math.floor(columnScores.length * 0.3));
  const firstChunk = columnScores.slice(0, chunkSize);
  const lastChunk = columnScores.slice(-chunkSize);

  const avgFirst = firstChunk.reduce((acc, c) => acc + c.totalAnswered, 0) / (firstChunk.length || 1);
  const avgLast = lastChunk.reduce((acc, c) => acc + c.totalAnswered, 0) / (lastChunk.length || 1);
  const enduranceSlope = Math.round((avgLast - avgFirst) * 10) / 10;

  let enduranceTrend: 'Naik (Meningkat)' | 'Stabil (Konsisten)' | 'Turun (Kelelahan)';
  if (enduranceSlope >= 1.5) {
    enduranceTrend = 'Naik (Meningkat)';
  } else if (enduranceSlope <= -1.5) {
    enduranceTrend = 'Turun (Kelelahan)';
  } else {
    enduranceTrend = 'Stabil (Konsisten)';
  }

  // Speed Category (PANK)
  let speedCategory: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';
  if (avgPerColumn >= 20) speedCategory = 'Sangat Baik';
  else if (avgPerColumn >= 15) speedCategory = 'Baik';
  else if (avgPerColumn >= 10) speedCategory = 'Cukup';
  else speedCategory = 'Kurang';

  // Accuracy Category (TIK)
  let accuracyCategory: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';
  if (overallAccuracy >= 95) accuracyCategory = 'Sangat Baik';
  else if (overallAccuracy >= 88) accuracyCategory = 'Baik';
  else if (overallAccuracy >= 78) accuracyCategory = 'Cukup';
  else accuracyCategory = 'Kurang';

  // Consistency Category (JAG)
  let consistencyCategory: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';
  if (fluctuationRange <= 3) consistencyCategory = 'Sangat Baik';
  else if (fluctuationRange <= 6) consistencyCategory = 'Baik';
  else if (fluctuationRange <= 10) consistencyCategory = 'Cukup';
  else consistencyCategory = 'Kurang';

  // Overall Score & Grade
  // Weightings: Speed 35%, Accuracy 35%, Consistency 15%, Endurance 15%
  const speedScore = Math.min(100, (avgPerColumn / 22) * 100);
  const accuracyScore = overallAccuracy;
  const consistencyScore = Math.max(0, 100 - fluctuationRange * 7);
  const enduranceScore = enduranceSlope >= 0 ? 100 : Math.max(40, 100 + enduranceSlope * 15);

  const overallScore = Math.round(
    speedScore * 0.35 + accuracyScore * 0.35 + consistencyScore * 0.15 + enduranceScore * 0.15
  );

  let overallGrade: 'Sangat Baik (A)' | 'Baik (B)' | 'Cukup (C)' | 'Kurang (D)';
  if (overallScore >= 88) overallGrade = 'Sangat Baik (A)';
  else if (overallScore >= 75) overallGrade = 'Baik (B)';
  else if (overallScore >= 60) overallGrade = 'Cukup (C)';
  else overallGrade = 'Kurang (D)';

  // Detailed Summary & Advice
  const adviceList: string[] = [];

  if (overallAccuracy < 90) {
    adviceList.push(
      'Tingkatkan Ketelitian: Fokus pada digit satuan dari penjumlahan. Jangan terburu-buru menekan tombol jika belum yakin.'
    );
  } else {
    adviceList.push('Ketelitian Sangat Baik: Pertahankan ritme ketelitian tinggi saat menambah kecepatan pengerjaan.');
  }

  if (fluctuationRange > 6) {
    adviceList.push(
      'Kurva Kerja Cenderung Fluktuatif: Cobalah menjaga ritme napas dan kecepatan yang konstan dari awal hingga akhir kolom.'
    );
  } else {
    adviceList.push('Kurva Kerja Stabil: Emosi dan konsentrasi Anda tergolong stabil dari awal hingga akhir tes.');
  }

  if (enduranceTrend === 'Turun (Kelelahan)') {
    adviceList.push(
      'Grafik Menurun di Kolom Akhir: Menandakan kelelahan stamina atau penurunan daya tahan stres. Latihan rutin akan meningkatkan stamina mental.'
    );
  } else if (enduranceTrend === 'Naik (Meningkat)') {
    adviceList.push(
      'Daya Tahan Tinggi: Kecepatan Anda meningkat seiring berjalannya waktu tes, menunjukkan motivasi & penyesuaian diri yang cepat.'
    );
  }

  adviceList.push(
    'Tips Numpad: Gunakan 1 tangan penuh pada numpad keyboard atau jempol di layar HP agar refleks tangan selaras dengan mata.'
  );

  const summaryText = `Anda berhasil menyelesaikan ${columns.length} kolom dengan total ${totalCorrect} jawaban benar dari ${totalAnswered} soal yang dijawab (Akurasi ${Math.round(
    overallAccuracy
  )}%). Rata-rata pengerjaan adalah ${avgPerColumn} soal per kolom dengan tren ketahanan ${enduranceTrend.toLowerCase()}.`;

  return {
    totalAnswered,
    totalCorrect,
    totalIncorrect,
    totalSkipped,
    overallAccuracy: Math.round(overallAccuracy * 10) / 10,
    avgPerColumn,
    maxPerColumn,
    minPerColumn,
    fluctuationRange,
    fluctuationStdDev,
    enduranceTrend,
    enduranceSlope,
    speedCategory,
    accuracyCategory,
    consistencyCategory,
    overallScore,
    overallGrade,
    summaryText,
    adviceList,
    columnScores,
  };
}
