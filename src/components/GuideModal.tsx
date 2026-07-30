import React from 'react';
import { X, HelpCircle, ShieldCheck, Zap, ArrowUp, ArrowDown, Target, Brain, Sparkles } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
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
        <div className="space-y-1 border-b border-slate-800 pb-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
            <Sparkles size={14} />
            <span>Panduan Psikotes Resmi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">Cara Kerja Tes Koran, Kraepelin & Pauli</h2>
        </div>

        {/* Modal Content Sections */}
        <div className="space-y-5 text-slate-300 text-xs sm:text-sm leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
          {/* Rule 1: Sum Unit Digit */}
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm text-amber-400">
              <ShieldCheck size={18} />
              <span>1. Aturan Penjumlahan (Aturan Satuan)</span>
            </h3>
            <p>
              Jumlahkan dua angka yang berdampingan secara vertikal. Tuliskan <strong>HANYA digit satuan</strong> dari hasil penjumlahan tersebut.
            </p>
            <div className="bg-slate-900 p-3 rounded-xl font-mono text-xs text-amber-300 space-y-1">
              <p>&bull; Contoh A: 8 + 7 = 15 &rarr; Ketik <span className="font-black text-white underline">5</span></p>
              <p>&bull; Contoh B: 3 + 4 = 7 &rarr; Ketik <span className="font-black text-white underline">7</span></p>
              <p>&bull; Contoh C: 9 + 9 = 18 &rarr; Ketik <span className="font-black text-white underline">8</span></p>
            </div>
          </div>

          {/* Rule 2: Differences Kraepelin vs Pauli */}
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm text-indigo-400">
              <ArrowUp size={18} />
              <span>2. Perbedaan Kraepelin vs Pauli</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900/80 p-3 rounded-xl border border-amber-500/30 space-y-1">
                <p className="font-bold text-amber-300 flex items-center gap-1">
                  <ArrowUp size={14} /> Kraepelin
                </p>
                <p className="text-slate-300">Pengerjaan bergerak dari <strong>BAWAH ke ATAS</strong> per kolom.</p>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-indigo-500/30 space-y-1">
                <p className="font-bold text-indigo-300 flex items-center gap-1">
                  <ArrowDown size={14} /> Pauli
                </p>
                <p className="text-slate-300">Pengerjaan bergerak dari <strong>ATAS ke BAWAH</strong> per kolom.</p>
              </div>
            </div>
          </div>

          {/* Rule 3: Column Timer */}
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm text-emerald-400">
              <Zap size={18} />
              <span>3. Waktu & Pindah Kolom Otomatis</span>
            </h3>
            <p>
              Setiap kolom memiliki batas waktu ketat (misalnya 15 atau 30 detik). Begitu waktu habis, sistem akan membunyikan instruksi <strong>"PINDAH!"</strong> dan fokus kursor berpindah secara otomatis ke kolom selanjutnya.
            </p>
          </div>

          {/* Rule 4: What HR Evaluates */}
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm text-purple-400">
              <Brain size={18} />
              <span>4. Apa yang Dinilai oleh Tim Psikolog / HR?</span>
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-300 text-xs">
              <li><strong>PANK (Kecepatan Kerja):</strong> Seberapa banyak total penjumlahan yang bisa Anda selesaikan.</li>
              <li><strong>TIK (Ketelitian):</strong> Memastikan tingkat kesalahan di bawah 5%. Kecepatan tanpa ketelitian akan menurunkan skor akhir.</li>
              <li><strong>JAG (Stabilitas Grafik):</strong> Grafik kerja ideal berbentuk stabil atau cenderung menanjak naik. Hindari penurunan drastis yang mencerminkan hilangnya konsentrasi.</li>
              <li><strong>HUT (Daya Tahan Stres):</strong> Menilai ketahanan mental Anda dalam menghadapi tekanan tugas rutin yang berulang.</li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-slate-800 pt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:brightness-110 cursor-pointer"
          >
            Mengerti, Siap Latihan
          </button>
        </div>
      </div>
    </div>
  );
};
