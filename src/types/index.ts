export interface Contraction {
  id: string;
  startTime: number;       // Unix timestamp (ms)
  endTime: number;         // Unix timestamp (ms)
  severity: 1 | 2 | 3 | null;
  durationMs: number;      // Computed on save
  intervalMs: number | null; // Computed on save
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;           // E.164 format
  method: 'sms' | 'whatsapp';
}

export interface Settings {
  vibrationEnabled: boolean;
  theme: 'system' | 'light' | 'dark';
  includeLocationInAlerts: boolean;
  hasCompletedOnboarding: boolean;
}

export type Severity = 1 | 2 | 3 | null;
export type SeverityLabel = 'Mild' | 'Moderate' | 'Intense' | 'Skipped';
