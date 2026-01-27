import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';

interface TimerContextType {
  isActive: boolean;
  elapsedMs: number;
  startTime: number | null;
  start: () => void;
  stop: () => { startTime: number; endTime: number } | null;
}

const TimerContext = createContext<TimerContextType | null>(null);

export function TimerProvider({ children }: { children: ReactNode }) {
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (startTime === null) return;

    const tick = () => setElapsedMs(Date.now() - startTime);
    const id = setInterval(tick, 100); // 10Hz for smooth display

    return () => clearInterval(id);
  }, [startTime]);

  // Handle visibility change - recalculate elapsed when tab becomes visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && startTime !== null) {
        setElapsedMs(Date.now() - startTime);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [startTime]);

  const start = useCallback(() => {
    setStartTime(Date.now());
    setElapsedMs(0);
  }, []);

  const stop = useCallback(() => {
    // Guard against calling stop when timer isn't active
    if (startTime === null) {
      return null;
    }
    const endTime = Date.now();
    const savedStartTime = startTime;
    setStartTime(null);
    setElapsedMs(0);
    return { startTime: savedStartTime, endTime };
  }, [startTime]);

  const value = useMemo(() => ({
    isActive: startTime !== null,
    elapsedMs,
    startTime,
    start,
    stop,
  }), [startTime, elapsedMs, start, stop]);

  return (
    <TimerContext.Provider value={value}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimer() {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within TimerProvider');
  }
  return context;
}
