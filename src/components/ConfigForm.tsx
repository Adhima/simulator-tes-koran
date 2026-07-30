import React from 'react';
import { TestConfig, TestType, TestTheme } from '../types';
import { Play, Clock, Columns, ArrowUp, ArrowDown, Zap, ShieldCheck, Cpu, Volume2, Sparkles, HelpCircle, Palette, Keyboard, Monitor } from 'lucide-react';

interface ConfigFormProps {
  config: TestConfig;
  onChangeConfig: (newConfig: TestConfig) => void;
  onStartTest: () => void;
  onOpenGuide: () => void;
}

export const ConfigForm: React.FC<ConfigFormProps> = ({
  config,
  onChangeConfig,
  onStartTest,
  onOpenGuide,
}) => {
  const updateField = <K extends keyof TestConfig>(field: K, value: TestConfig[K]) => {
    onChangeConfig({
      ...config,
      [field]: value,
    });
  };

  const applyPreset = (preset: {
    testType: TestType;
    columnTimeSeconds: number;
    totalColumns: number;
    digitsPerColumn: number;
  }) => {
    onChangeConfig({
      ...config,
      ...preset,
    });
  };

  const themeOptions: {
    id: TestTheme;
    name: string;
    desc: string;
    bgClass: string;
    borderClass: string;
    textPreview: string;
  }[] = [
    {
      id: 'paper',
      name: 'Kertas Koran Klasik',
      desc: 'Sangat mirip lembar fisik Tes Koran / Kraepelin asli',
      bgClass: 'bg-[#fbf7ee] text-stone-900 border-amber-300',
      borderClass: 'border-amber-400',
      textPreview: '7 + 8 = 5',
    },
    {
      id: 'dark',
      name: 'Dark Studio (Gelap)',
      desc: 'Tampilan studio gelap modern, nyaman di mata',
      bgClass: 'bg-slate-900 text-slate-100 border-slate-700',
      borderClass: 'border-indigo-500',
      textPreview: '7 + 8 = 5',
    },
    {
      id: 'light',
      name: 'Clean Light (Terang)',
      desc: 'Minimalis putih bersih dengan kontras tinggi',
      bgClass: 'bg-slate-100 text-slate-800 border-slate-300',
      borderClass: 'border-blue-500',
      textPreview: '7 + 8 = 5',
    },
    {
      id: 'cyber',
      name: 'Cyberpunk Neon',
      desc: 'Kontras tinggi hitam pekat dengan aksen neon',
      bgClass: 'bg-zinc-950 text-cyan-300 border-cyan-500/50',
      borderClass: 'border-cyan-400',
      textPreview: '7 + 8 = 5',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Sparkles size={14} />
            <span>Simulasi Psikotes Kerja & Kedinasan 2026</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-100 tracking-tight leading-snug">
            Latihan Tes Koran, Kraepelin & Pauli Interaktif PC
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Dioptimalkan khusus pengguna PC/Keyboard (Numpad & Tombol 0-9). Sistem berpindah kolom otomatis sesuai timer dan mengkalkulasi kurva kerja psikotes resmi.
          </p>

          {/* Key Rule Pills */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700">
              <Keyboard size={14} className="text-amber-400" />
              <span>InputKeyboard PC (Numpad & 0-9)</span>
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>Aturan Satuan (7+8=15 &rarr; ketik 5)</span>
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700">
              <Clock size={14} className="text-amber-400" />
              <span>Auto-Pindah Kolom</span>
            </span>
          </div>
        </div>
      </div>

      {/* Theme / Visual Style Selection */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Palette size={16} className="text-amber-400" />
            <span>Pilih Desain Lembar Tes (Tema Tampilan)</span>
          </span>
          <span className="text-xs text-amber-400 font-semibold uppercase">
            Aktif: {themeOptions.find((t) => t.id === config.theme)?.name}
          </span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {themeOptions.map((t) => {
            const isSelected = config.theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => updateField('theme', t.id)}
                className={`p-4 rounded-xl text-left border transition-all space-y-2 relative cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-amber-400 bg-slate-850 border-amber-500 shadow-xl'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">{t.name}</span>
                  {isSelected && (
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                  )}
                </div>

                {/* Theme Mini Card Preview */}
                <div className={`p-2.5 rounded-lg border text-center font-mono text-xs font-black shadow-inner ${t.bgClass}`}>
                  {t.textPreview}
                </div>

                <p className="text-[11px] text-slate-400 leading-snug">{t.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preset Quick Buttons */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase flex items-center gap-2">
          <Zap size={16} className="text-amber-400" />
          <span>Pilihan Mode & Preset Latihan Cepat</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() =>
              applyPreset({
                testType: 'kraepelin',
                columnTimeSeconds: 15,
                totalColumns: 10,
                digitsPerColumn: 30,
              })
            }
            className={`p-4 rounded-xl text-left border transition-all space-y-2 group relative ${
              config.testType === 'kraepelin' && config.columnTimeSeconds === 15 && config.totalColumns === 10
                ? 'bg-amber-500/10 border-amber-500 text-amber-300 shadow-md shadow-amber-500/10 ring-1 ring-amber-500/50'
                : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-850'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                Kraepelin Standar
              </span>
              <ArrowUp size={16} className="text-amber-400" />
            </div>
            <p className="font-bold text-sm text-slate-100 group-hover:text-amber-300 transition-colors">
              Kraepelin Official
            </p>
            <p className="text-xs text-slate-400">15s / kolom &bull; 10 kolom &bull; Bawah ke Atas</p>
          </button>

          <button
            onClick={() =>
              applyPreset({
                testType: 'pauli',
                columnTimeSeconds: 30,
                totalColumns: 10,
                digitsPerColumn: 40,
              })
            }
            className={`p-4 rounded-xl text-left border transition-all space-y-2 group relative ${
              config.testType === 'pauli' && config.columnTimeSeconds === 30 && config.totalColumns === 10
                ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300 shadow-md shadow-indigo-500/10 ring-1 ring-indigo-500/50'
                : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-850'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                Pauli Standard
              </span>
              <ArrowDown size={16} className="text-indigo-400" />
            </div>
            <p className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors">
              Simulasi Tes Pauli
            </p>
            <p className="text-xs text-slate-400">30s / kolom &bull; 10 kolom &bull; Atas ke Bawah</p>
          </button>

          <button
            onClick={() =>
              applyPreset({
                testType: 'kraepelin',
                columnTimeSeconds: 10,
                totalColumns: 5,
                digitsPerColumn: 20,
              })
            }
            className={`p-4 rounded-xl text-left border transition-all space-y-2 group relative ${
              config.columnTimeSeconds === 10 && config.totalColumns === 5
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-850'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                Latihan Cepat
              </span>
              <Zap size={16} className="text-emerald-400" />
            </div>
            <p className="font-bold text-sm text-slate-100 group-hover:text-emerald-300 transition-colors">
              Warm-up (5 Kolom)
            </p>
            <p className="text-xs text-slate-400">10s / kolom &bull; 5 kolom &bull; Latihan refleks</p>
          </button>

          <button
            onClick={() =>
              applyPreset({
                testType: 'pauli',
                columnTimeSeconds: 45,
                totalColumns: 15,
                digitsPerColumn: 50,
              })
            }
            className={`p-4 rounded-xl text-left border transition-all space-y-2 group relative ${
              config.columnTimeSeconds === 45 && config.totalColumns === 15
                ? 'bg-purple-500/10 border-purple-500 text-purple-300 shadow-md shadow-purple-500/10 ring-1 ring-purple-500/50'
                : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-850'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                Maraton Ketahanan
              </span>
              <ShieldCheck size={16} className="text-purple-400" />
            </div>
            <p className="font-bold text-sm text-slate-100 group-hover:text-purple-300 transition-colors">
              Tes Stamina Panjang
            </p>
            <p className="text-xs text-slate-400">45s / kolom &bull; 15 kolom &bull; Uji stamina tinggi</p>
          </button>
        </div>
      </div>

      {/* Main Custom Configuration Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
        <h3 className="text-lg font-bold text-slate-100 border-b border-slate-800 pb-3 flex items-center justify-between">
          <span>Kustomisasi Parameter Tes Koran</span>
          <button
            onClick={onOpenGuide}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
          >
            <HelpCircle size={14} />
            <span>Cara Menghitung Skor</span>
          </button>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Test Direction Mode */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <span>Jenis Tes & Arah Pengerjaan</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => updateField('testType', 'kraepelin')}
                className={`p-3.5 rounded-xl border font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  config.testType === 'kraepelin'
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-md'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <ArrowUp size={18} />
                <span>Kraepelin (Bawah &rarr; Atas)</span>
              </button>
              <button
                type="button"
                onClick={() => updateField('testType', 'pauli')}
                className={`p-3.5 rounded-xl border font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  config.testType === 'pauli'
                    ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 font-bold shadow-md'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <ArrowDown size={18} />
                <span>Pauli (Atas &rarr; Bawah)</span>
              </button>
            </div>
          </div>

          {/* Column Timer (Seconds per Column) */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-amber-400" />
                <span>Waktu Per Kolom</span>
              </span>
              <span className="text-amber-400 font-bold">{config.columnTimeSeconds} Detik</span>
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[10, 15, 30, 45, 60].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => updateField('columnTimeSeconds', sec)}
                  className={`py-2.5 rounded-lg border text-xs font-bold transition-all ${
                    config.columnTimeSeconds === sec
                      ? 'bg-amber-500 border-amber-400 text-slate-950 shadow'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>
          </div>

          {/* Total Columns */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Columns size={14} className="text-indigo-400" />
                <span>Jumlah Kolom Total</span>
              </span>
              <span className="text-indigo-400 font-bold">{config.totalColumns} Kolom</span>
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[5, 10, 15, 20, 30].map((cols) => (
                <button
                  key={cols}
                  type="button"
                  onClick={() => updateField('totalColumns', cols)}
                  className={`py-2.5 rounded-lg border text-xs font-bold transition-all ${
                    config.totalColumns === cols
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  {cols} Col
                </button>
              ))}
            </div>
          </div>

          {/* Digits per Column (Height of column) */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Cpu size={14} className="text-emerald-400" />
                <span>Jumlah Deret Angka Per Kolom</span>
              </span>
              <span className="text-emerald-400 font-bold">{config.digitsPerColumn} Angka</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[20, 30, 40, 50].map((digits) => (
                <button
                  key={digits}
                  type="button"
                  onClick={() => updateField('digitsPerColumn', digits)}
                  className={`py-2.5 rounded-lg border text-xs font-bold transition-all ${
                    config.digitsPerColumn === digits
                      ? 'bg-emerald-600 border-emerald-400 text-white shadow'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  {digits} Angka
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Input Method & Audio Settings */}
        <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center justify-between bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/60">
            <div>
              <p className="text-xs font-bold text-slate-200">Efek Suara Perpindahan (Chime)</p>
              <p className="text-[11px] text-slate-400">Bunyi lonceng saat pindah kolom</p>
            </div>
            <button
              type="button"
              onClick={() => updateField('soundEnabled', !config.soundEnabled)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                config.soundEnabled
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-800 border-slate-700 text-slate-500'
              }`}
            >
              {config.soundEnabled ? 'Aktif' : 'Mati'}
            </button>
          </div>

          <div className="flex items-center justify-between bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/60">
            <div>
              <p className="text-xs font-bold text-slate-200">Numpad Sentuh Di Layar</p>
              <p className="text-[11px] text-slate-400">Sembunyikan jika menggunakan keyboard PC</p>
            </div>
            <button
              type="button"
              onClick={() => updateField('showOnScreenKeypad', !config.showOnScreenKeypad)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                config.showOnScreenKeypad
                  ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              {config.showOnScreenKeypad ? 'Tampilkan' : 'Sembunyikan (Keyboard PC)'}
            </button>
          </div>
        </div>

        {/* Start Test CTA Button */}
        <div className="pt-2">
          <button
            onClick={onStartTest}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-lg shadow-xl shadow-amber-500/20 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <Play size={22} className="fill-slate-950" />
            <span>Mulai Tes Koran Now ({config.testType.toUpperCase()})</span>
          </button>
          <p className="text-center text-xs text-slate-400 mt-2">
            Estimasi waktu total: Math.round({config.totalColumns * config.columnTimeSeconds} detik) (
            {( (config.totalColumns * config.columnTimeSeconds) / 60 ).toFixed(1)} menit)
          </p>
        </div>
      </div>
    </div>
  );
};
