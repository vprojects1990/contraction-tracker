import { TimerProvider } from './contexts/TimerContext';
import { ContractionsProvider } from './contexts/ContractionsContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { ErrorBoundary } from './components/common';
import { TimerScreen } from './screens/TimerScreen';

export default function App() {
  return (
    <ErrorBoundary>
      <SettingsProvider>
        <ContractionsProvider>
          <TimerProvider>
            <TimerScreen />
          </TimerProvider>
        </ContractionsProvider>
      </SettingsProvider>
    </ErrorBoundary>
  );
}
