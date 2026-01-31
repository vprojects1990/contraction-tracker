import { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { useContractions } from '../contexts/ContractionsContext';
import { Modal } from '../components/common';
import type { Settings } from '../types';

function exportCSV(contractions: { startTime: number; endTime: number; durationMs: number; intervalMs: number | null; severity: number | null }[]) {
  const header = 'Start Time,End Time,Duration (s),Interval (min),Severity\n';
  const rows = contractions.map(c => {
    const start = new Date(c.startTime).toISOString();
    const end = new Date(c.endTime).toISOString();
    const duration = (c.durationMs / 1000).toFixed(1);
    const interval = c.intervalMs !== null ? (c.intervalMs / 60000).toFixed(1) : '';
    const severity = c.severity ?? '';
    return `${start},${end},${duration},${interval},${severity}`;
  }).join('\n');

  const blob = new Blob([header + rows], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `contractions-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

const themeOptions: { value: Settings['theme']; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function SettingsScreen() {
  const { settings, updateSettings } = useSettings();
  const { contractions, clearAll } = useContractions();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <div className="flex flex-col p-4 pb-20 bg-stone-50 dark:bg-stone-700 min-h-full">
      <h1 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-4">Settings</h1>

      {/* Appearance */}
      <section className="mb-6">
        <h2 className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wide mb-2">Appearance</h2>
        <div className="bg-stone-100 dark:bg-stone-600 rounded-lg p-1 flex">
          {themeOptions.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => updateSettings({ theme: value })}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                settings.theme === value
                  ? 'bg-white dark:bg-stone-500 text-stone-900 dark:text-stone-100 shadow-sm'
                  : 'text-stone-500 dark:text-stone-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Haptics */}
      <section className="mb-6">
        <h2 className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wide mb-2">Haptics</h2>
        <div className="bg-stone-100 dark:bg-stone-600 rounded-lg px-4 py-3 flex items-center justify-between">
          <span className="text-sm text-stone-900 dark:text-stone-100">Vibration</span>
          <button
            role="switch"
            aria-checked={settings.vibrationEnabled}
            onClick={() => updateSettings({ vibrationEnabled: !settings.vibrationEnabled })}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              settings.vibrationEnabled ? 'bg-amber-600' : 'bg-stone-300 dark:bg-stone-500'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                settings.vibrationEnabled ? 'translate-x-5' : ''
              }`}
            />
          </button>
        </div>
      </section>

      {/* Data */}
      <section className="mb-6">
        <h2 className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wide mb-2">Data</h2>
        <div className="bg-stone-100 dark:bg-stone-600 rounded-lg overflow-hidden">
          <button
            onClick={() => exportCSV(contractions)}
            disabled={contractions.length === 0}
            className="w-full px-4 py-3 text-sm text-left text-stone-900 dark:text-stone-100 disabled:opacity-50 border-b border-stone-200 dark:border-stone-500"
          >
            Export as CSV
          </button>
          <button
            onClick={() => setShowClearConfirm(true)}
            disabled={contractions.length === 0}
            className="w-full px-4 py-3 text-sm text-left text-rose-600 dark:text-rose-400 disabled:opacity-50"
          >
            Clear All Data
          </button>
        </div>
      </section>

      {/* About */}
      <section>
        <h2 className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wide mb-2">About</h2>
        <div className="bg-stone-100 dark:bg-stone-600 rounded-lg px-4 py-3">
          <p className="text-sm text-stone-900 dark:text-stone-100">Contraction Tracker</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">v0.1.0</p>
        </div>
      </section>

      {/* Clear confirmation modal */}
      <Modal isOpen={showClearConfirm} onClose={() => setShowClearConfirm(false)}>
        <div className="p-6 text-center">
          <p className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-2">
            Clear all data?
          </p>
          <p className="text-sm text-stone-500 dark:text-stone-400 mb-6">
            This will permanently delete all recorded contractions.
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
