import { useState } from 'react';
import { useContractions } from '../contexts/ContractionsContext';
import { TimelineRail } from '../components/History';
import { Modal } from '../components/common';
import { formatDuration, formatInterval } from '../utils/helpers';

export function HistoryScreen() {
  const { contractions, deleteContraction, clearAll } = useContractions();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const totalCount = contractions.length;
  const avgDuration =
    totalCount > 0
      ? contractions.reduce((s, c) => s + c.durationMs, 0) / totalCount
      : 0;
  const withInterval = contractions.filter(c => c.intervalMs !== null);
  const avgInterval =
    withInterval.length > 0
      ? withInterval.reduce((s, c) => s + c.intervalMs!, 0) / withInterval.length
      : null;

  return (
    <div className="flex flex-col p-4 pb-20 bg-stone-50 dark:bg-stone-700 min-h-full">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-stone-900 dark:text-stone-100">History</h1>
        {totalCount > 0 && (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="text-sm text-rose-500 hover:text-rose-600"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Summary stats */}
      {totalCount > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-stone-100 dark:bg-stone-600 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-stone-900 dark:text-stone-100">{totalCount}</p>
            <p className="text-xs text-stone-500 dark:text-stone-400">Total</p>
          </div>
          <div className="bg-stone-100 dark:bg-stone-600 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-stone-900 dark:text-stone-100">
              {formatDuration(avgDuration)}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">Avg Duration</p>
          </div>
          <div className="bg-stone-100 dark:bg-stone-600 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-stone-900 dark:text-stone-100">
              {formatInterval(avgInterval)}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">Avg Interval</p>
          </div>
        </div>
      )}

      {/* Timeline */}
      <TimelineRail contractions={contractions} onDelete={deleteContraction} />

      {/* Clear confirmation modal */}
      <Modal isOpen={showClearConfirm} onClose={() => setShowClearConfirm(false)}>
        <div className="p-6 text-center">
          <p className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-2">
            Clear all contractions?
          </p>
          <p className="text-sm text-stone-500 dark:text-stone-400 mb-6">
            This cannot be undone.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setShowClearConfirm(false)}
              className="flex-1 py-2 rounded-lg border border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-300"
            >
              Cancel
            </button>
            <button
              onClick={() => { clearAll(); setShowClearConfirm(false); }}
              className="flex-1 py-2 rounded-lg bg-rose-600 text-white"
            >
              Clear All
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
