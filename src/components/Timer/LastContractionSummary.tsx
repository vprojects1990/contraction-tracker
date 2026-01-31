import { useContractions } from '../../contexts/ContractionsContext';
import { formatDuration, formatInterval } from '../../utils/helpers';
import { Badge } from '../common/Badge';

export function LastContractionSummary() {
  const { contractions } = useContractions();

  if (!contractions || contractions.length === 0) {
    return (
      <div className="bg-stone-100 dark:bg-stone-700 rounded-xl p-4 text-center w-full max-w-xs">
        <p className="text-xs text-stone-500 dark:text-stone-400">No contractions recorded yet</p>
      </div>
    );
  }

  // Most recent is first (sorted on add)
  const last = contractions[0];

  // Guard against malformed data
  if (!last || typeof last.durationMs !== 'number') {
    return (
      <div className="bg-rose-100 dark:bg-rose-900 rounded-xl p-4 text-center w-full max-w-xs">
        <p className="text-xs text-rose-700 dark:text-rose-300">Error loading contraction data</p>
      </div>
    );
  }

  return (
    <div className="bg-stone-100 dark:bg-stone-700 rounded-xl p-4 text-center w-full max-w-xs">
      <p className="text-xs text-stone-500 dark:text-stone-400 mb-2">Last contraction</p>
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <span className="font-semibold text-lg dark:text-stone-100">
          {formatDuration(last.durationMs)}
        </span>
        <Badge severity={last.severity} />
        {last.intervalMs != null && last.intervalMs > 0 && (
          <span className="text-sm text-stone-500 dark:text-stone-400">
            {formatInterval(last.intervalMs)} apart
          </span>
        )}
      </div>
    </div>
  );
}
