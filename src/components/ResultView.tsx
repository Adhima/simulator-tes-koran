import React, { useEffect } from 'react';
import { ColumnData, TestConfig, EvaluationResult } from '../types';
import { calculateTestResults } from '../utils/evaluator';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Award,
  CheckCircle,
  XCircle,
  BarChart3,
  RotateCcw,
  Sliders,
  Printer,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
  Target,
  Brain,
  Download,
} from 'lucide-react';

interface ResultViewProps {
  columns: ColumnData[];
  config: TestConfig;
  onRetry: () => void;
  onNewTest: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  columns,
  config,
  onRetry,
  onNewTest,
}) => {
  const result: EvaluationResult = calculateTestResults(columns);

  // Trigger celebration confetti
  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  // Save result to LocalStorage
  useEffect(() => {
    try {
      const existingHistory = JSON.parse(
        localStorage.getItem('tes_koran_history') || '[]'
      );
      const newItem = {
        id: `tes_${Date.now()}`,
        timestamp: new Date().toLocaleString('id-ID', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        config,
        evaluation: result,
      };
      const updatedHistory = [newItem, ...existingHistory].slice(0, 30); // keep last 30
      localStorage.getItem('tes_koran_history');
      localStorage.setItem('tes_koran_history', JSON.stringify(updatedHistory));
    } catch {
      // Ignore storage errors
    }
  }, [columns, config, result]);

  // Recharts Chart Data format
  const chartData = result.columnScores.map((c) => ({
    kolom: `K${c.columnIndex + 1}`,
    jawaban: c.totalAnswered,
    benar: c.totalCorrect,
    salah: c.totalIncorrect,
    akurasi: c.accuracyPercentage,
  }));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 text-slate-100">
      {/* Top Victory Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-amber-500/30 p-6 sm:p-8 shadow-2xl text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
          <Trophy size={16} />
          <span>Hasil Evaluasi Psikotes Tes Koran</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
          Skor Akhir: <span className="text-amber-400">{result.overallScore}</span> / 100
        </h2>

        <div className="inline-block px-4 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-extrabold text-lg sm:text-xl">
          Predikat: {result.overallGrade}
        </div>

        <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
          {result.summaryText}
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onRetry}
            className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-sm hover:brightness-110 transition-all flex items-center gap-2 shadow-lg cursor-pointer"
          >
            <RotateCcw size={16} />
            <span>Ulangi Tes Ini</span>
          </button>
          <button
            onClick={onNewTest}
            className="px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 font-bold text-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sliders size={16} />
            <span>Ubah Pengaturan</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all flex items-center gap-2 shadow-md cursor-pointer"
          >
            <Printer size={16} />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </div>

      {/* Key Metrics Grid (PANK, TIK, JAG, HUT) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* PANK / Speed */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Kecepatan (PANK)</span>
            <Zap size={18} className="text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-100">{result.totalAnswered}</span>
            <span className="text-xs text-slate-400">Soal Dijawab</span>
          </div>
          <div className="text-xs font-medium text-amber-400">
            Rata-rata: {result.avgPerColumn} / kolom ({result.speedCategory})
          </div>
        </div>

        {/* TIK / Accuracy */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Ketelitian (TIK)</span>
            <Target size={18} className="text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-100">{result.overallAccuracy}%</span>
            <span className="text-xs text-emerald-400">({result.totalCorrect} Benar)</span>
          </div>
          <div className="text-xs font-medium text-emerald-400">
            Salah: {result.totalIncorrect} &bull; Kategori {result.accuracyCategory}
          </div>
        </div>

        {/* JAG / Consistency */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Stabilitas (JAG)</span>
            <ShieldCheck size={18} className="text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-100">{result.fluctuationRange}</span>
            <span className="text-xs text-slate-400">Rentang Fluktuasi</span>
          </div>
          <div className="text-xs font-medium text-indigo-400">
            Standar Deviasi: {result.fluctuationStdDev} ({result.consistencyCategory})
          </div>
        </div>

        {/* HUT / Endurance Trend */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Daya Tahan (HUT)</span>
            <TrendingUp size={18} className="text-purple-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-slate-100">{result.enduranceTrend}</span>
          </div>
          <div className="text-xs font-medium text-purple-400">
            Arah Tren: {result.enduranceSlope >= 0 ? '+' : ''}{result.enduranceSlope}
          </div>
        </div>
      </div>

      {/* Work Curve Graph (Grafik Kurva Kerja) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <BarChart3 size={20} className="text-amber-400" />
              <span>Grafik Kurva Hasil Kerja Per Kolom</span>
            </h3>
            <p className="text-xs text-slate-400">
              Grafik ini menunjukkan ritme kecepatan dan stabilitas performa Anda di setiap pergantian kolom.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>
              Jumlah Jawaban
            </span>
            <span className="flex items-center gap-1.5 text-indigo-400 font-semibold">
              <span className="w-3 h-3 rounded-full bg-indigo-400 inline-block"></span>
              Rata-Rata ({result.avgPerColumn})
            </span>
          </div>
        </div>

        {/* Recharts Chart */}
        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="kolom" stroke="#94a3b8" tick={{ fontSize: 12 }} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '12px',
                }}
              />
              <ReferenceLine y={result.avgPerColumn} stroke="#818cf8" strokeDasharray="5 5" label={{ value: 'Avg', fill: '#818cf8', fontSize: 10 }} />
              <Line
                type="monotone"
                dataKey="jawaban"
                name="Soal Dijawab"
                stroke="#fbbf24"
                strokeWidth={3}
                dot={{ fill: '#fbbf24', r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Psychological Assessment Advice & Tips */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
          <Brain size={20} className="text-indigo-400" />
          <span>Analisis & Rekomendasi Psikotes</span>
        </h3>

        <div className="space-y-3">
          {result.adviceList.map((advice, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
              <CheckCircle size={18} className="text-emerald-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{advice}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Table Breakdown per Column */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl overflow-x-auto">
        <h3 className="text-base font-bold text-slate-100">Detail Rincian Tiap Kolom</h3>
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider">
              <th className="py-2.5 px-3">Kolom</th>
              <th className="py-2.5 px-3">Dijawab</th>
              <th className="py-2.5 px-3">Benar</th>
              <th className="py-2.5 px-3">Salah</th>
              <th className="py-2.5 px-3">Akurasi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-200">
            {result.columnScores.map((c) => (
              <tr key={c.columnIndex} className="hover:bg-slate-800/40">
                <td className="py-2.5 px-3 font-bold text-amber-400">Kolom {c.columnIndex + 1}</td>
                <td className="py-2.5 px-3">{c.totalAnswered}</td>
                <td className="py-2.5 px-3 text-emerald-400 font-semibold">{c.totalCorrect}</td>
                <td className="py-2.5 px-3 text-red-400">{c.totalIncorrect}</td>
                <td className="py-2.5 px-3 font-bold">{c.accuracyPercentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
