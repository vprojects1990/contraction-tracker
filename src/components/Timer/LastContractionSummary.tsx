import { useContractions } from '../../contexts/ContractionsContext';
import { formatDuration, formatInterval } from '../../utils/helpers';
import { Badge } from '../common/Badge';

export function LastContractionSummary() {
  const { contractions } = useContractions();

  if (!contractions || contractions.length === 0) {
    return (
      <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 text-center w-full max-w-xs">
        <p className="text-xs text-gray-500 dark:text-gray-400">No contractions recorded yet</p>
      </div>
    );
  }

  // Most recent is first (sorted on add)
  const last = contractions[0];

  // Guard against malformed data
  if (!last || typeof last.durationMs !== 'number') {
    return (
      <div className="bg-red-100 dark:bg-red-900 rounded-xl p-4 text-center w-full max-w-xs">
        <p className="text-xs text-red-700 dark:text-red-300">Error loading contraction data</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 text-center w-full max-w-xs">
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Last contraction</p>
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <span className="font-semibold text-lg dark:text-white">
          {formatDuration(last.durationMs)}
        </span>
        <Badge severity={last.severity} />
        {last.intervalMs != null && last.intervalMs > 0 && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {formatInterval(last.intervalMs)} apart
          </span>
        )}
      </div>
    </div>
  );
}
