import { useTimer } from '../../contexts/TimerContext';
import { formatDuration } from '../../utils/helpers';

export function TimerDisplay() {
  const { elapsedMs, isActive } = useTimer();

  return (
    <div className="text-center" role="timer" aria-live="polite" aria-atomic="true">
      <div
        className={`text-7xl font-mono font-bold tabular-nums ${
          isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-300 dark:text-gray-600'
        }`}
        aria-label={`Elapsed time: ${formatDuration(elapsedMs)}`}
      >
        {formatDuration(elapsedMs)}
      </div>
      <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
        {isActive ? 'Timing contraction...' : 'Tap to start timing'}
      </p>
    </div>
  );
}
