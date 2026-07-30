import React from 'react';
import { Play, RotateCcw, History, HelpCircle, Volume2, VolumeX, BarChart2 } from 'lucide-react';
import { TestConfig } from '../types';

interface HeaderProps {
  config: TestConfig;
  onUpdateConfig: (newConfig: Partial<TestConfig>) => void;
  onOpenHistory: () => void;
  onOpenGuide: () => void;
  onResetToSetup: () => void;
  isTestActive: boolean;
  onPauseTest?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  onUpdateConfig,
  onOpenHistory,
  onOpenGuide,
  onResetToSetup,
  isTestActive,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-lg px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Logo / App Name */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={onResetToSetup}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-md border border-amber-400/30">
            +
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-wide text-amber-400 flex items-center gap-2">
              Tes Koran & Pauli <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">Interaktif</span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">
              Simulasi & Latihan Kecepatan, Ketelitian, Stabilitas Konsentrasi
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={() => onUpdateConfig({ soundEnabled: !config.soundEnabled })}
            className={`p-2 rounded-lg border transition-all text-xs font-medium flex items-center gap-1.5 ${
              config.soundEnabled
                ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-slate-800/50 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
            title={config.soundEnabled ? 'Suara Aktif' : 'Suara Hening'}
          >
            {config.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="hidden md:inline">{config.soundEnabled ? 'Suara ON' : 'Suara OFF'}</span>
          </button>

          {/* Guide Button */}
          <button
            onClick={onOpenGuide}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-all text-xs font-medium flex items-center gap-1.5"
            title="Panduan & Aturan Tes Koran"
          >
            <HelpCircle size={16} className="text-blue-400" />
            <span className="hidden md:inline">Panduan</span>
          </button>

          {/* History Button */}
          <button
            onClick={onOpenHistory}
            className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-all text-xs font-medium flex items-center gap-1.5"
            title="Riwayat Hasil Latihan"
          >
            <History size={16} className="text-emerald-400" />
            <span className="hidden md:inline">Riwayat</span>
          </button>

          {/* Setup / Reset Button */}
          {isTestActive ? (
            <button
              onClick={onResetToSetup}
              className="px-3 py-2 rounded-lg bg-red-900/40 border border-red-700/50 text-red-300 hover:bg-red-800/60 transition-all text-xs font-semibold flex items-center gap-1.5"
            >
              <RotateCcw size={15} />
              <span>Batal Tes</span>
            </button>
          ) : (
            <button
              onClick={onResetToSetup}
              className="px-3 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-indigo-600 text-slate-950 font-bold hover:brightness-110 transition-all text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/10"
            >
              <BarChart2 size={15} />
              <span>Pengaturan Tes</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
