import { useTimer } from '../../contexts/TimerContext';
import { formatDuration } from '../../utils/helpers';

export function TimerDisplay() {
  const { elapsedMs, isActive } = useTimer();

  return (
    <div className="text-center" role="timer" aria-live="polite" aria-atomic="true">
      <div
        className={`text-7xl font-mono font-bold tabular-nums ${
          isActive ? 'text-amber-700 dark:text-amber-500' : 'text-stone-300 dark:text-stone-600'
        }`}
        aria-label={`Elapsed time: ${formatDuration(elapsedMs)}`}
      >
        {formatDuration(elapsedMs)}
      </div>
      <p className="text-stone-500 dark:text-stone-400 mt-2 text-sm">
        {isActive ? 'Timing contraction...' : 'Tap to start timing'}
      </p>
    </div>
  );
}
