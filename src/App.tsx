import { useState } from 'react';
import { TimerProvider } from './contexts/TimerContext';
import { ContractionsProvider, useContractions } from './contexts/ContractionsContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { ErrorBoundary } from './components/common';
import { TimerScreen } from './screens/TimerScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { BottomNav } from './components/Navigation/BottomNav';
import { PatternBanner } from './components/PatternBanner/PatternBanner';

type Tab = 'timer' | 'history';

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('timer');
  const { contractions } = useContractions();

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-800">
      <PatternBanner contractions={contractions} />
      {activeTab === 'timer' ? <TimerScreen /> : <HistoryScreen />}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SettingsProvider>
        <ContractionsProvider>
          <TimerProvider>
            <AppContent />
          </TimerProvider>
        </ContractionsProvider>
      </SettingsProvider>
    </ErrorBoundary>
  );
}
