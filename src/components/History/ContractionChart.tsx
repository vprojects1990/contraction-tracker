import type { Contraction } from '../../types';
import { formatTime, formatDuration, formatInterval, getSeverityLabel } from '../../utils/helpers';
import type { Severity } from '../../types';

interface TimelineRailProps {
  contractions: Contraction[];
  onDelete: (id: string) => void;
}

const MAX_GAP_PX = 80;
const MIN_GAP_PX = 16;

function getSeverityDotColor(severity: Severity): string {
  switch (severity) {
    case 1: return 'bg-severity-mild';
    case 2: return 'bg-severity-moderate';
    case 3: return 'bg-severity-intense';
    default: return 'bg-stone-400';
  }
}

function getSeverityTextColor(severity: Severity): string {
  switch (severity) {
    case 1: return 'text-severity-mild';
    case 2: return 'text-severity-moderate';
    case 3: return 'text-severity-intense';
    default: return 'text-stone-400';
  }
}

export function TimelineRail({ contractions, onDelete }: TimelineRailProps) {
  if (contractions.length === 0) {
    return (
      <p className="text-center text-stone-400 dark:text-stone-500 py-8">
        No contractions recorded yet.
      </p>
    );
  }

  // Most recent first
  const sorted = [...contractions].sort((a, b) => b.startTime - a.startTime);

  // Calculate gap heights proportional to intervals
  const intervals = sorted.map((c, i) => {
    if (i === sorted.length - 1) return 0;
    return c.startTime - sorted[i + 1].startTime;
  });
  const maxInterval = Math.max(...intervals.filter(i => i > 0), 1);

  return (
    <div className="relative pl-8">
      {/* Vertical rail line */}
      <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-stone-200 dark:bg-stone-600" />

      {sorted.map((c, i) => {
        // Gap below this node (space before previous contraction)
        const interval = intervals[i];
        const gapPx = interval > 0
          ? MIN_GAP_PX + (interval / maxInterval) * (MAX_GAP_PX - MIN_GAP_PX)
          : MIN_GAP_PX;

        return (
          <div key={c.id}>
            {/* Node */}
            <div className="relative flex items-start gap-3">
              {/* Dot on rail */}
              <div
                className={`absolute -left-8 top-1 w-6 h-6 rounded-full border-2 border-stone-50 dark:border-stone-700 ${getSeverityDotColor(c.severity)} shrink-0 z-10`}
              />

              {/* Content */}
              <div className="flex-1 min-w-0 flex items-start justify-between">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      {formatTime(c.startTime)}
                    </span>
                    <span className={`text-xs font-medium ${getSeverityTextColor(c.severity)}`}>
                      {getSeverityLabel(c.severity)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-stone-500 dark:text-stone-400">
                      Duration: {formatDuration(c.durationMs)}
                    </span>
                    {c.intervalMs != null && (
                      <span className="text-xs text-stone-400 dark:text-stone-500">
                        {formatInterval(c.intervalMs)} since last
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => onDelete(c.id)}
                  className="text-stone-300 hover:text-rose-500 dark:text-stone-600 dark:hover:text-rose-400 p-1 shrink-0"
                  aria-label="Delete contraction"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Interval gap — show label in the gap if there's an interval */}
            {i < sorted.length - 1 && (
              <div
                className="relative flex items-center pl-1"
                style={{ height: `${gapPx}px` }}
              >
                {interval > 0 && (
                  <span className="absolute -left-[21px] top-1/2 -translate-y-1/2 text-[10px] text-stone-400 dark:text-stone-500 bg-stone-50 dark:bg-stone-700 px-0.5">
                    {formatInterval(interval)}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
