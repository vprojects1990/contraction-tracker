import { TimerProvider } from './contexts/TimerContext';
import { ContractionsProvider } from './contexts/ContractionsContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { TimerScreen } from './screens/TimerScreen';

export default function App() {
  return (
    <SettingsProvider>
      <ContractionsProvider>
        <TimerProvider>
          <TimerScreen />
        </TimerProvider>
      </ContractionsProvider>
    </SettingsProvider>
  );
}
