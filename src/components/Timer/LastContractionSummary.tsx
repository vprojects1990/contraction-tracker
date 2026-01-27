import { useContractions } from '../../contexts/ContractionsContext';
import { formatDuration, formatInterval } from '../../utils/helpers';
import { Badge } from '../common/Badge';

export function LastContractionSummary() {
  const { contractions } = useContractions();

  if (contractions.length === 0) return null;

  // Most recent is first (sorted on add)
  const last = contractions[0];

  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 text-center w-full max-w-xs">
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Last contraction</p>
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <span className="font-semibold text-lg dark:text-white">
          {formatDuration(last.durationMs)}
        </span>
        <Badge severity={last.severity} />
        {last.intervalMs && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {formatInterval(last.intervalMs)} apart
          </span>
        )}
      </div>
    </div>
  );
}
