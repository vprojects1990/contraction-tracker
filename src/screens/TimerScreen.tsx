import { useState } from 'react';
import { TimerDisplay, TimerButton, LastContractionSummary } from '../components/Timer';
import { SeverityPicker } from '../components/SeverityPicker/SeverityPicker';
import { useContractions } from '../contexts/ContractionsContext';
import type { Severity } from '../types';

export function TimerScreen() {
  const [pendingContraction, setPendingContraction] = useState<{
    startTime: number;
    endTime: number;
  } | null>(null);

  const { addContraction } = useContractions();

  const handleStop = (startTime: number, endTime: number) => {
    setPendingContraction({ startTime, endTime });
  };

  const handleSeveritySelect = (severity: Severity) => {
    if (pendingContraction) {
      addContraction(
        pendingContraction.startTime,
        pendingContraction.endTime,
        severity
      );
      setPendingContraction(null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 pb-20 bg-stone-50 dark:bg-stone-800" style={{ minHeight: 'calc(100vh - 60px)' }}>
      <TimerDisplay />

      <div className="my-12">
        <TimerButton onStop={handleStop} />
      </div>

      <LastContractionSummary />

      <SeverityPicker
        isOpen={pendingContraction !== null}
        onSelect={handleSeveritySelect}
      />
    </div>
  );
}
