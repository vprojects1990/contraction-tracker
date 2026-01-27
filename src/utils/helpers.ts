import type { Severity } from '../types';

export function generateId(): string {
  return crypto.randomUUID();
}

export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes > 0) {
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${seconds}s`;
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatInterval(ms: number | null): string {
  if (ms === null) return '-';
  const minutes = Math.round(ms / 60000);
  return `${minutes} min`;
}

export function getSeverityLabel(severity: Severity): string {
  switch (severity) {
    case 1: return 'Mild';
    case 2: return 'Moderate';
    case 3: return 'Intense';
    default: return 'Skipped';
  }
}

export function getSeverityColor(severity: Severity): string {
  switch (severity) {
    case 1: return 'bg-severity-mild';
    case 2: return 'bg-severity-moderate';
    case 3: return 'bg-severity-intense';
    default: return 'bg-gray-400';
  }
}
