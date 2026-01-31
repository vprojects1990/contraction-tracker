import { useTimer } from '../../contexts/TimerContext';
import { useVibration } from '../../hooks/useVibration';

interface TimerButtonProps {
  onStop: (startTime: number, endTime: number) => void;
}

export function TimerButton({ onStop }: TimerButtonProps) {
  const { isActive, start, stop } = useTimer();
  const { vibrate } = useVibration();

  const handleClick = () => {
    vibrate(50);

    if (isActive) {
      const times = stop();
      if (times) {
        onStop(times.startTime, times.endTime);
      }
    } else {
      start();
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label={isActive ? 'Stop timing contraction' : 'Start timing contraction'}
      aria-pressed={isActive}
      className={`w-48 h-48 rounded-full text-3xl font-bold shadow-lg transition-all
        active:scale-95 select-none touch-manipulation
        ${isActive
          ? 'bg-rose-600 hover:bg-rose-700 text-white'
          : 'bg-amber-700 hover:bg-amber-800 text-white'
        }`}
      style={{
        animation: isActive ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none',
      }}
    >
      {isActive ? 'STOP' : 'START'}
    </button>
  );
}
