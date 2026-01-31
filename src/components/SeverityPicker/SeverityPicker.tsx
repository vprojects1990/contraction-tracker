import { Modal } from '../common/Modal';
import type { Severity } from '../../types';
import { useVibration } from '../../hooks/useVibration';

interface SeverityPickerProps {
  isOpen: boolean;
  onSelect: (severity: Severity) => void;
}

const severityOptions: { value: Severity; label: string; color: string }[] = [
  { value: 1, label: 'Mild', color: 'bg-severity-mild hover:opacity-90' },
  { value: 2, label: 'Moderate', color: 'bg-severity-moderate hover:opacity-90' },
  { value: 3, label: 'Intense', color: 'bg-severity-intense hover:opacity-90' },
];

export function SeverityPicker({ isOpen, onSelect }: SeverityPickerProps) {
  const { vibrate } = useVibration();

  const handleSelect = (severity: Severity) => {
    vibrate(30);
    onSelect(severity);
  };

  return (
    <Modal isOpen={isOpen} onClose={() => handleSelect(null)} aria-labelledby="severity-picker-title">
      <h2 id="severity-picker-title" className="text-xl font-semibold text-center mb-6 dark:text-stone-100">
        How intense was it?
      </h2>

      <div className="space-y-3" role="group" aria-label="Severity options">
        {severityOptions.map(({ value, label, color }) => (
          <button
            key={value}
            onClick={() => handleSelect(value)}
            aria-label={`Rate as ${label}`}
            className={`w-full py-4 rounded-xl text-white font-semibold text-lg
              transition-all active:scale-98 ${color}`}
          >
            {label}
          </button>
        ))}

        <button
          onClick={() => handleSelect(null)}
          aria-label="Skip rating"
          className="w-full py-3 rounded-xl text-stone-500 dark:text-stone-400
            font-medium text-base hover:bg-stone-100 dark:hover:bg-stone-700 transition-all"
        >
          Skip
        </button>
      </div>
    </Modal>
  );
}
