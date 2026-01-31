import type { Contraction } from '../types';

interface PatternResult {
  isActive: boolean;
  message: string;
  averageInterval: number;
  averageDuration: number;
}

/**
 * Detects the 5-1-1 pattern:
 * - Contractions every 5 minutes or less (interval ≤ 5 min)
 * - Each lasting at least 1 minute (duration ≥ 60s)
 * - Sustained for at least 1 hour (minimum 3 contractions within that window)
 */
export function detect511Pattern(contractions: Contraction[]): PatternResult {
  const inactive: PatternResult = {
    isActive: false,
    message: '',
    averageInterval: 0,
    averageDuration: 0,
  };

  if (contractions.length < 3) return inactive;

  // Sort by startTime descending (most recent first)
  const sorted = [...contractions].sort((a, b) => b.startTime - a.startTime);

  // Find qualifying contractions: duration ≥ 1 minute
  const qualifying = sorted.filter(c => c.durationMs >= 60_000);
  if (qualifying.length < 3) return inactive;

  // Check if qualifying contractions have intervals ≤ 5 minutes
  // and span at least 1 hour
  const withIntervals: Contraction[] = [];

  for (let i = 0; i < qualifying.length; i++) {
    if (i === 0) {
      withIntervals.push(qualifying[i]);
      continue;
    }
    // Interval between consecutive qualifying contractions (start to start)
    const interval = qualifying[i - 1].startTime - qualifying[i].startTime;
    if (interval <= 5 * 60_000) {
      withIntervals.push(qualifying[i]);
    } else {
      // Break in pattern — if we already have enough, stop; otherwise reset
      if (withIntervals.length >= 3) break;
      withIntervals.length = 0;
      withIntervals.push(qualifying[i]);
    }
  }

  if (withIntervals.length < 3) return inactive;

  // Check 1-hour span
  const newest = withIntervals[0].startTime;
  const oldest = withIntervals[withIntervals.length - 1].startTime;
  const spanMs = newest - oldest;

  if (spanMs < 60 * 60_000) return inactive;

  // Calculate averages
  const avgDuration =
    withIntervals.reduce((sum, c) => sum + c.durationMs, 0) / withIntervals.length;

  let totalInterval = 0;
  for (let i = 1; i < withIntervals.length; i++) {
    totalInterval += withIntervals[i - 1].startTime - withIntervals[i].startTime;
  }
  const avgInterval = totalInterval / (withIntervals.length - 1);

  const avgIntervalMin = Math.round(avgInterval / 60_000);
  const avgDurationSec = Math.round(avgDuration / 1000);

  return {
    isActive: true,
    message: `5-1-1 pattern detected: contractions every ~${avgIntervalMin} min, lasting ~${avgDurationSec}s`,
    averageInterval: avgInterval,
    averageDuration: avgDuration,
  };
}
