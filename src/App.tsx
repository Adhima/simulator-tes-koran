import React, { useState } from 'react';
import { TestConfig, ColumnData } from './types';
import { Header } from './components/Header';
import { ConfigForm } from './components/ConfigForm';
import { TestArena } from './components/TestArena';
import { ResultView } from './components/ResultView';
import { GuideModal } from './components/GuideModal';
import { HistoryModal } from './components/HistoryModal';

export default function App() {
  const [config, setConfig] = useState<TestConfig>({
    testType: 'kraepelin',
    columnTimeSeconds: 15,
    totalColumns: 10,
    digitsPerColumn: 30,
    soundEnabled: true,
    theme: 'paper',
    showOnScreenKeypad: false,
  });

  const [viewState, setViewState] = useState<'setup' | 'testing' | 'results'>('setup');
  const [completedColumns, setCompletedColumns] = useState<ColumnData[]>([]);

  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  const handleUpdateConfig = (updated: Partial<TestConfig>) => {
    setConfig((prev) => ({ ...prev, ...updated }));
  };

  const handleStartTest = () => {
    setViewState('testing');
  };

  const handleFinishTest = (finalCols: ColumnData[]) => {
    setCompletedColumns(finalCols);
    setViewState('results');
  };

  const handleCancelTest = () => {
    setViewState('setup');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header Navbar */}
      <Header
        config={config}
        onUpdateConfig={handleUpdateConfig}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onResetToSetup={() => setViewState('setup')}
        isTestActive={viewState === 'testing'}
      />

      {/* Main View Router */}
      <main className="pb-12">
        {viewState === 'setup' && (
          <ConfigForm
            config={config}
            onChangeConfig={setConfig}
            onStartTest={handleStartTest}
            onOpenGuide={() => setIsGuideOpen(true)}
          />
        )}

        {viewState === 'testing' && (
          <TestArena
            config={config}
            onFinishTest={handleFinishTest}
            onCancelTest={handleCancelTest}
          />
        )}

        {viewState === 'results' && (
          <ResultView
            columns={completedColumns}
            config={config}
            onRetry={handleStartTest}
            onNewTest={() => setViewState('setup')}
          />
        )}
      </main>

      {/* Modals */}
      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
      <HistoryModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />
    </div>
  );
}
