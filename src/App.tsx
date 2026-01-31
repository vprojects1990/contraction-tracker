import { useState } from 'react';
import { TimerProvider } from './contexts/TimerContext';
import { ContractionsProvider, useContractions } from './contexts/ContractionsContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { ErrorBoundary } from './components/common';
import { TimerScreen } from './screens/TimerScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { BottomNav } from './components/Navigation/BottomNav';
import { PatternBanner } from './components/PatternBanner/PatternBanner';

type Tab = 'timer' | 'history' | 'settings';

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('timer');
  const { contractions } = useContractions();

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-800">
      <PatternBanner contractions={contractions} />
      {activeTab === 'timer' && <TimerScreen />}
      {activeTab === 'history' && <HistoryScreen />}
      {activeTab === 'settings' && <SettingsScreen />}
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
