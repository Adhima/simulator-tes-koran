import React, { useState, useEffect } from 'react';
import { TestHistoryItem } from '../types';
import { X, History, Trash2, Trophy, BarChart2, Calendar, CheckCircle } from 'lucide-react';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose }) => {
  const [historyItems, setHistoryItems] = useState<TestHistoryItem[]>([]);

  useEffect(() => {
    if (isOpen) {
      try {
        const saved = JSON.parse(localStorage.getItem('tes_koran_history') || '[]');
        setHistoryItems(saved);
      } catch {
        setHistoryItems([]);
      }
    }
  }, [isOpen]);

  const clearHistory = () => {
    if (confirm('Apakah Anda yakin ingin menghapus seluruh riwayat latihan?')) {
      localStorage.removeItem('tes_koran_history');
      setHistoryItems([]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-100 flex items-center gap-2">
              <History className="text-amber-400" size={24} />
              <span>Riwayat Hasil Latihan Tes Koran</span>
            </h2>
            <p className="text-xs text-slate-400">
              Catatan performa dan perkembangan kecepatan & ketelitian Anda dari waktu ke waktu.
            </p>
          </div>

          {historyItems.length > 0 && (
            <button
              onClick={clearHistory}
              className="p-2 rounded-xl bg-red-950/50 text-red-400 border border-red-800/50 hover:bg-red-900/60 transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              title="Hapus Riwayat"
            >
              <Trash2 size={15} />
              <span className="hidden sm:inline">Hapus Semua</span>
            </button>
          )}
        </div>

        {/* History List or Empty State */}
        {historyItems.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <BarChart2 size={48} className="mx-auto text-slate-700" />
            <p className="text-slate-400 text-sm font-medium">Belum ada riwayat hasil latihan.</p>
            <p className="text-slate-500 text-xs">Selesaikan sesi latihan pertama Anda untuk melihat perkembangan di sini.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {historyItems.map((item) => (
              <div
                key={item.id}
                className="bg-slate-800/50 border border-slate-700/60 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-600 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {item.config.testType.toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar size={12} />
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    {item.config.totalColumns} Kolom &bull; {item.config.columnTimeSeconds}s/kolom &bull;{' '}
                    {item.evaluation.totalAnswered} Soal Dijawab
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-700/50 justify-between sm:justify-end">
                  <div className="text-left sm:text-right">
                    <div className="text-lg font-black text-amber-400">
                      Skor: {item.evaluation.overallScore} / 100
                    </div>
                    <div className="text-xs text-emerald-400 font-semibold">
                      Akurasi {item.evaluation.overallAccuracy}% ({item.evaluation.overallGrade})
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Footer */}
        <div className="border-t border-slate-800 pt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 font-bold text-sm hover:bg-slate-700 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
