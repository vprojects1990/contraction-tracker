import type { Contraction } from '../../types';
import { formatTime, formatDuration, formatInterval } from '../../utils/helpers';
import { Badge } from '../common';

interface ContractionListProps {
  contractions: Contraction[];
  onDelete: (id: string) => void;
}

export function ContractionList({ contractions, onDelete }: ContractionListProps) {
  if (contractions.length === 0) {
    return (
      <p className="text-center text-stone-500 dark:text-stone-400 py-8">
        No contractions recorded yet.
      </p>
    );
  }

  // Most recent first
  const sorted = [...contractions].sort((a, b) => b.startTime - a.startTime);

  return (
    <div className="divide-y divide-stone-200 dark:divide-stone-700">
      {sorted.map(c => (
        <div key={c.id} className="flex items-center justify-between py-3 px-1">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-sm font-medium text-stone-900 dark:text-stone-100 w-14 shrink-0">
              {formatTime(c.startTime)}
            </span>
            <span className="text-sm text-stone-600 dark:text-stone-300 w-12 shrink-0">
              {formatDuration(c.durationMs)}
            </span>
            <Badge severity={c.severity} />
            <span className="text-xs text-stone-400 dark:text-stone-500">
              {formatInterval(c.intervalMs)}
            </span>
          </div>
          <button
            onClick={() => onDelete(c.id)}
            className="text-stone-400 hover:text-rose-500 dark:hover:text-rose-400 p-1 shrink-0"
            aria-label="Delete contraction"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
