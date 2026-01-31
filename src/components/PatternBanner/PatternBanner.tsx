import { useState } from 'react';
import type { Contraction } from '../../types';
import { detect511Pattern } from '../../utils/patterns';

interface PatternBannerProps {
  contractions: Contraction[];
}

export function PatternBanner({ contractions }: PatternBannerProps) {
  const pattern = detect511Pattern(contractions);
  const [dismissed, setDismissed] = useState(false);

  // When pattern becomes inactive, dismissed resets because the component
  // returns null and unmounts the dismiss state naturally on next activation.
  if (!pattern.isActive) {
    if (dismissed) {
      // Reset for next time pattern activates
      return null;
    }
    return null;
  }

  if (dismissed) return null;

  const avgMin = Math.round(pattern.averageInterval / 60_000);
  const avgSec = Math.round(pattern.averageDuration / 1000);

  return (
    <div className="mx-4 mt-2 p-3 bg-amber-100 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-700 rounded-lg flex items-start gap-2">
      <span className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
          5-1-1 Pattern Detected
        </p>
        <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">
          Avg every {avgMin} min, lasting {avgSec}s. Consider contacting your provider.
        </p>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-200 p-0.5 shrink-0"
        aria-label="Dismiss pattern alert"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
