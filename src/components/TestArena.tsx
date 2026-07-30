import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TestConfig, ColumnData, QuestionCell, TestTheme } from '../types';
import { generateTestData } from '../utils/generator';
import { soundFx } from '../utils/audio';
import { Clock, ArrowUp, ArrowDown, Pause, Play, RotateCcw, AlertCircle, CheckCircle2, Volume2, Sparkles, Keyboard, Eye, EyeOff } from 'lucide-react';

interface TestArenaProps {
  config: TestConfig;
  onFinishTest: (columns: ColumnData[]) => void;
  onCancelTest: () => void;
}

export const TestArena: React.FC<TestArenaProps> = ({ config, onFinishTest, onCancelTest }) => {
  const [columns, setColumns] = useState<ColumnData[]>(() => generateTestData(config));
  const [activeColumnIndex, setActiveColumnIndex] = useState<number>(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(() =>
    config.testType === 'kraepelin' ? config.digitsPerColumn - 2 : 0
  );
  const [columnTimeLeft, setColumnTimeLeft] = useState<number>(config.columnTimeSeconds);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [columnNotification, setColumnNotification] = useState<string | null>(null);
  const [showKeypadOverride, setShowKeypadOverride] = useState<boolean>(config.showOnScreenKeypad);

  const containerRef = useRef<HTMLDivElement>(null);
  const activeCellRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalPairsPerCol = config.digitsPerColumn - 1;

  // Handle column time countdown
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setColumnTimeLeft((prev) => {
        if (prev <= 0.1) {
          // Column time expired! Move to next column
          handleColumnTimeExpired();
          return config.columnTimeSeconds;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeColumnIndex, isPaused, config]);

  // Handle column timeout
  const handleColumnTimeExpired = useCallback(() => {
    soundFx.playColumnSwitch(config.soundEnabled);

    // Show banner notification
    setColumnNotification(`PINDAH KOLOM ${activeColumnIndex + 2}!`);
    setTimeout(() => setColumnNotification(null), 1200);

    setColumns((prevCols) => {
      const nextCols = [...prevCols];
      nextCols[activeColumnIndex] = {
        ...nextCols[activeColumnIndex],
        completed: true,
      };
      return nextCols;
    });

    if (activeColumnIndex + 1 >= config.totalColumns) {
      // Test finished!
      soundFx.playFinishFanfare(config.soundEnabled);
      setColumns((finalCols) => {
        onFinishTest(finalCols);
        return finalCols;
      });
    } else {
      const nextColIdx = activeColumnIndex + 1;
      setActiveColumnIndex(nextColIdx);
      setActiveQuestionIndex(
        config.testType === 'kraepelin' ? totalPairsPerCol - 1 : 0
      );
      setColumnTimeLeft(config.columnTimeSeconds);
    }
  }, [activeColumnIndex, config, totalPairsPerCol, onFinishTest]);

  // Auto-scroll active column into view
  useEffect(() => {
    if (activeCellRef.current) {
      activeCellRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center',
      });
    }
  }, [activeColumnIndex, activeQuestionIndex]);

  // Handle digit input (0 - 9)
  const handleDigitInput = useCallback(
    (inputDigit: number) => {
      if (isPaused) return;

      soundFx.playTap(config.soundEnabled);

      setColumns((prevCols) => {
        const updatedCols = [...prevCols];
        const currentColumn = { ...updatedCols[activeColumnIndex] };
        const updatedQuestions = [...currentColumn.questions];

        const q = { ...updatedQuestions[activeQuestionIndex] };
        q.userAnswer = inputDigit;
        q.isCorrect = inputDigit === q.correctAnswer;
        q.answeredAtTimestamp = Date.now();

        updatedQuestions[activeQuestionIndex] = q;
        currentColumn.questions = updatedQuestions;
        updatedCols[activeColumnIndex] = currentColumn;

        return updatedCols;
      });

      // Move active question index based on direction
      if (config.testType === 'kraepelin') {
        // Bottom to Top: decrement index
        if (activeQuestionIndex > 0) {
          setActiveQuestionIndex((prev) => prev - 1);
        } else {
          // Reached top of column before time expired -> auto advance to next column!
          handleColumnTimeExpired();
        }
      } else {
        // Pauli: Top to Bottom: increment index
        if (activeQuestionIndex < totalPairsPerCol - 1) {
          setActiveQuestionIndex((prev) => prev + 1);
        } else {
          // Reached bottom of column before time expired -> auto advance to next column!
          handleColumnTimeExpired();
        }
      }
    },
    [
      isPaused,
      config,
      activeColumnIndex,
      activeQuestionIndex,
      totalPairsPerCol,
      handleColumnTimeExpired,
    ]
  );

  // Keyboard Event Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isPaused) return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigitInput(parseInt(e.key, 10));
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        // Go back one step in active column if possible
        if (config.testType === 'kraepelin') {
          if (activeQuestionIndex < totalPairsPerCol - 1) {
            setActiveQuestionIndex((prev) => prev + 1);
          }
        } else {
          if (activeQuestionIndex > 0) {
            setActiveQuestionIndex((prev) => prev - 1);
          }
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, handleDigitInput, config, activeQuestionIndex, totalPairsPerCol]);

  // Progress Stats
  const activeColData = columns[activeColumnIndex];
  const totalAnsweredSoFar = columns.reduce(
    (acc, col) => acc + col.questions.filter((q) => q.userAnswer !== null).length,
    0
  );
  const totalCorrectSoFar = columns.reduce(
    (acc, col) => acc + col.questions.filter((q) => q.isCorrect === true).length,
    0
  );

  const timePct = Math.max(0, (columnTimeLeft / config.columnTimeSeconds) * 100);

  // Determine 3 visible columns range centered around activeColumnIndex
  let startColIdx = Math.max(0, activeColumnIndex - 1);
  if (startColIdx + 3 > columns.length) {
    startColIdx = Math.max(0, columns.length - 3);
  }
  const visibleColumns = columns.slice(startColIdx, startColIdx + 3);

  // Helper for Theme Styles
  const getThemeClasses = (theme: TestTheme) => {
    switch (theme) {
      case 'paper':
        return {
          wrapper: 'bg-[#fbf7ee] text-amber-950',
          header: 'bg-[#f2ece0] border-b border-amber-300 text-stone-900',
          colActive: 'bg-[#f0e7d5] border-2 border-amber-800 shadow-2xl ring-2 ring-amber-700/60 font-bold',
          colInactive: 'bg-[#f8f3e8]/50 border-amber-300/40 text-stone-600',
          colPast: 'bg-[#eee7d8]/40 border-amber-300/30 text-stone-500',
          cellActive: 'bg-amber-800 text-amber-50 ring-2 ring-amber-600 font-black scale-105 shadow-md',
          cellFilled: 'bg-[#e4dac6] text-stone-900 border border-stone-400',
          cellEmpty: 'bg-[#f3edd9] text-stone-400 border border-amber-300 border-dashed',
          digitText: 'text-stone-900',
          bottomBar: 'bg-[#f2ece0] border-t border-amber-300 text-stone-900',
        };
      case 'light':
        return {
          wrapper: 'bg-slate-100 text-slate-900',
          header: 'bg-white border-b border-slate-300 text-slate-900 shadow-sm',
          colActive: 'bg-blue-50 border-2 border-blue-600 shadow-2xl ring-2 ring-blue-400/50 font-bold',
          colInactive: 'bg-white/50 border-slate-200 text-slate-500',
          colPast: 'bg-slate-200/40 border-slate-300 text-slate-400',
          cellActive: 'bg-blue-600 text-white ring-2 ring-blue-300 font-black scale-105 shadow-md',
          cellFilled: 'bg-slate-200 text-slate-900 border border-slate-300',
          cellEmpty: 'bg-slate-50 text-slate-400 border border-slate-300 border-dashed',
          digitText: 'text-slate-900',
          bottomBar: 'bg-white border-t border-slate-300 text-slate-900',
        };
      case 'cyber':
        return {
          wrapper: 'bg-zinc-950 text-cyan-300',
          header: 'bg-zinc-900 border-b border-cyan-900/80 text-cyan-200 shadow-md',
          colActive: 'bg-cyan-950/60 border-2 border-cyan-400 shadow-2xl ring-2 ring-cyan-400/60 font-bold',
          colInactive: 'bg-zinc-900/30 border-cyan-950/40 text-cyan-800',
          colPast: 'bg-zinc-900/20 border-cyan-950/20 text-cyan-900',
          cellActive: 'bg-cyan-400 text-zinc-950 ring-2 ring-cyan-400/60 font-black scale-105 shadow-lg',
          cellFilled: 'bg-zinc-800 text-cyan-200 border border-cyan-800',
          cellEmpty: 'bg-zinc-950 text-cyan-900 border border-cyan-900 border-dashed',
          digitText: 'text-cyan-100',
          bottomBar: 'bg-zinc-900 border-t border-cyan-900/80 text-cyan-200',
        };
      case 'dark':
      default:
        return {
          wrapper: 'bg-slate-950 text-slate-100',
          header: 'bg-slate-900 border-b border-slate-800 text-slate-100 shadow-md',
          colActive: 'bg-slate-900 border-2 border-amber-400 shadow-2xl ring-2 ring-amber-400/50 font-bold',
          colInactive: 'bg-slate-900/30 border-slate-800/40 text-slate-500',
          colPast: 'bg-slate-900/20 border-slate-800/20 text-slate-600',
          cellActive: 'bg-amber-400 text-slate-950 ring-2 ring-amber-400/50 font-black scale-105 shadow-lg',
          cellFilled: 'bg-slate-800 text-slate-200 border border-slate-700',
          cellEmpty: 'bg-slate-900/80 text-slate-600 border border-slate-800 border-dashed',
          digitText: 'text-slate-100',
          bottomBar: 'bg-slate-900 border-t border-slate-800 text-slate-100',
        };
    }
  };

  const themeStyle = getThemeClasses(config.theme);

  return (
    <div className={`min-h-[calc(100vh-65px)] flex flex-col justify-between select-none relative overflow-hidden ${themeStyle.wrapper}`}>
      {/* Column Switch Notification Toast */}
      {columnNotification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-2xl shadow-2xl border-2 border-amber-200 text-lg sm:text-xl flex items-center gap-2 animate-bounce">
          <Sparkles size={24} />
          <span>{columnNotification}</span>
        </div>
      )}

      {/* Top Floating Dashboard Timer & Stats */}
      <div className={`p-3 sm:p-4 sticky top-0 z-20 backdrop-blur-md ${themeStyle.header}`}>
        <div className="max-w-6xl mx-auto space-y-2">
          <div className="flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/40 font-bold uppercase tracking-wide">
                {config.testType === 'kraepelin' ? 'Kraepelin (Bawah \u2192 Atas)' : 'Pauli (Atas \u2192 Bawah)'}
              </span>
              <span>
                Kolom <strong className="text-base font-black">{activeColumnIndex + 1}</strong> / {config.totalColumns}
              </span>
            </div>

            {/* Quick Live Counters */}
            <div className="hidden sm:flex items-center gap-4 text-xs font-medium">
              <span>
                Dijawab: <strong className="text-emerald-500 font-bold">{totalAnsweredSoFar}</strong>
              </span>
              <span>
                Benar: <strong className="text-amber-500 font-bold">{totalCorrectSoFar}</strong>
              </span>
            </div>

            {/* Pause & Exit buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPaused((p) => !p)}
                className="px-3 py-1.5 rounded-lg bg-black/10 dark:bg-slate-800 border border-black/20 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {isPaused ? <Play size={14} className="text-emerald-500" /> : <Pause size={14} className="text-amber-500" />}
                <span>{isPaused ? 'Lanjut' : 'Jeda (Spasi)'}</span>
              </button>
              <button
                onClick={onCancelTest}
                className="px-2.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-300 hover:bg-red-500/20 text-xs font-semibold cursor-pointer"
              >
                Keluar
              </button>
            </div>
          </div>

          {/* Active Column Timer Progress Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1">
                <Clock size={14} className="text-amber-500" />
                Sisa Waktu Kolom {activeColumnIndex + 1}
              </span>
              <span className={`font-mono text-sm ${columnTimeLeft < 3 ? 'text-red-500 animate-pulse font-black' : 'text-amber-600 dark:text-amber-400'}`}>
                {columnTimeLeft.toFixed(1)}s
              </span>
            </div>
            <div className="w-full bg-black/10 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5 border border-black/10 dark:border-slate-700/60">
              <div
                className={`h-full rounded-full transition-all duration-100 ${
                  columnTimeLeft < 3
                    ? 'bg-gradient-to-r from-red-500 to-amber-500'
                    : 'bg-gradient-to-r from-amber-500 to-indigo-500'
                }`}
                style={{ width: `${timePct}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Paper Sheet (Focused 3 Columns Container) */}
      <div
        ref={containerRef}
        className="flex-1 overflow-x-auto p-4 sm:p-6 flex justify-center items-start gap-3 sm:gap-6 scroll-smooth min-h-[420px]"
      >
        {visibleColumns.map((col) => {
          const colIdx = col.columnIndex;
          const isActiveCol = colIdx === activeColumnIndex;
          const isPastCol = colIdx < activeColumnIndex;

          return (
            <div
              key={col.columnIndex}
              className={`flex-shrink-0 w-24 sm:w-28 md:w-32 rounded-2xl p-2.5 sm:p-3 transition-all duration-300 relative ${
                isActiveCol
                  ? `${themeStyle.colActive} opacity-100 scale-100 z-10 shadow-2xl ring-2`
                  : `${themeStyle.colInactive} opacity-30 scale-95`
              }`}
            >
              {/* Column Top Header Badge */}
              <div
                className={`text-center pb-1.5 border-b mb-2.5 ${
                  isActiveCol
                    ? 'border-amber-500/50 font-black text-amber-600 dark:text-amber-300'
                    : 'border-black/10 dark:border-slate-800 font-bold opacity-50 text-xs'
                }`}
              >
                <div className="text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1">
                  <span>Kolom {colIdx + 1}</span>
                  {config.testType === 'kraepelin' ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                </div>
                {isPastCol && (
                  <span className="text-[9px] text-emerald-500 font-bold">Selesai</span>
                )}
                {isActiveCol && (
                  <span className="text-[9px] text-amber-500 font-black uppercase tracking-widest block">UTAMA</span>
                )}
              </div>

              {/* Stacked Digits & Input Cells */}
              <div className="space-y-0.5 font-mono text-center">
                {col.digits.map((digit, digitIdx) => {
                  const questionForPair = col.questions[digitIdx];

                  return (
                    <React.Fragment key={digitIdx}>
                      {/* Digit Box - Compact & Readable */}
                      <div className={`py-0.5 text-lg sm:text-xl font-bold tracking-wider flex items-center justify-center ${themeStyle.digitText}`}>
                        {digit}
                      </div>

                      {/* Input Answer Cell between adjacent digits */}
                      {questionForPair && (
                        <div
                          ref={
                            isActiveCol && digitIdx === activeQuestionIndex
                              ? activeCellRef
                              : null
                          }
                          onClick={() => {
                            if (isActiveCol && !isPaused) {
                              setActiveQuestionIndex(digitIdx);
                            }
                          }}
                          className={`my-0.5 py-0.5 px-1.5 rounded-md text-sm sm:text-base font-bold flex items-center justify-center transition-all cursor-pointer ${
                            isActiveCol && digitIdx === activeQuestionIndex
                              ? themeStyle.cellActive
                              : questionForPair.userAnswer !== null
                              ? themeStyle.cellFilled
                              : themeStyle.cellEmpty
                          }`}
                        >
                          {questionForPair.userAnswer !== null ? (
                            <span>{questionForPair.userAnswer}</span>
                          ) : isActiveCol && digitIdx === activeQuestionIndex ? (
                            <span className="font-black animate-pulse text-sm">?</span>
                          ) : (
                            <span className="opacity-30 text-[10px]">&bull;</span>
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Control Bar / Keypad */}
      <div className={`p-3 sticky bottom-0 z-30 shadow-2xl backdrop-blur-md ${themeStyle.bottomBar}`}>
        <div className="max-w-md mx-auto space-y-2">
          {/* PC Keyboard Status Banner / Toggle */}
          <div className="flex items-center justify-between text-xs px-2 py-1 bg-black/5 dark:bg-slate-800/80 rounded-lg border border-black/10 dark:border-slate-700/60">
            <span className="flex items-center gap-1.5 font-medium">
              <Keyboard size={15} className="text-amber-500" />
              <span>Keyboard PC: Tekan Numpad / Angka <strong>0-9</strong></span>
            </span>
            <button
              type="button"
              onClick={() => setShowKeypadOverride((v) => !v)}
              className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              {showKeypadOverride ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{showKeypadOverride ? 'Sembunyikan Numpad' : 'Tampilkan Numpad Layar'}</span>
            </button>
          </div>

          {/* On-screen Keypad (Conditional) */}
          {showKeypadOverride && (
            <div className="grid grid-cols-5 gap-2 pt-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                <button
                  key={num}
                  onClick={() => handleDigitInput(num)}
                  disabled={isPaused}
                  className="py-3 rounded-xl bg-black/10 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 active:scale-95 font-black text-xl border border-black/10 dark:border-slate-700 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pause Modal */}
      {isPaused && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
            <Pause size={48} className="mx-auto text-amber-400" />
            <h3 className="text-xl font-bold text-slate-100">Tes Dijeda</h3>
            <p className="text-slate-400 text-xs">
              Waktu kolom dihentikan sementara. Tekan tombol di bawah atau tombol <strong>[Spasi]</strong> di keyboard untuk melanjutkan.
            </p>
            <button
              onClick={() => setIsPaused(false)}
              className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-black text-sm shadow-lg hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play size={16} className="fill-slate-950" />
              <span>Lanjutkan Tes</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
