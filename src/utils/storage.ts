import type { Contraction, Settings, EmergencyContact } from '../types';

const STORAGE_KEYS = {
  CONTRACTIONS: 'contraction-tracker-data',
  SETTINGS: 'contraction-tracker-settings',
  CONTACTS: 'contraction-tracker-contacts',
} as const;

const defaultSettings: Settings = {
  vibrationEnabled: true,
  theme: 'system',
  includeLocationInAlerts: false,
  hasCompletedOnboarding: false,
};

// Type guards for validation
function isValidContraction(obj: unknown): obj is Contraction {
  if (typeof obj !== 'object' || obj === null) return false;
  const c = obj as Record<string, unknown>;
  return (
    typeof c.id === 'string' &&
    typeof c.startTime === 'number' &&
    typeof c.endTime === 'number' &&
    (c.severity === null || c.severity === 1 || c.severity === 2 || c.severity === 3) &&
    typeof c.durationMs === 'number' &&
    (c.intervalMs === null || typeof c.intervalMs === 'number')
  );
}

function isValidContact(obj: unknown): obj is EmergencyContact {
  if (typeof obj !== 'object' || obj === null) return false;
  const c = obj as Record<string, unknown>;
  return (
    typeof c.id === 'string' &&
    typeof c.name === 'string' &&
    typeof c.phone === 'string' &&
    (c.method === 'sms' || c.method === 'whatsapp')
  );
}

function isValidSettings(obj: unknown): obj is Partial<Settings> {
  if (typeof obj !== 'object' || obj === null) return false;
  const s = obj as Record<string, unknown>;
  return (
    (s.vibrationEnabled === undefined || typeof s.vibrationEnabled === 'boolean') &&
    (s.theme === undefined || s.theme === 'system' || s.theme === 'light' || s.theme === 'dark') &&
    (s.includeLocationInAlerts === undefined || typeof s.includeLocationInAlerts === 'boolean') &&
    (s.hasCompletedOnboarding === undefined || typeof s.hasCompletedOnboarding === 'boolean')
  );
}

export const storage = {
  getContractions: (): Contraction[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONTRACTIONS);
      if (!data) return [];
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) return [];
      // Filter out any invalid entries
      return parsed.filter(isValidContraction);
    } catch {
      return [];
    }
  },

  saveContractions: (contractions: Contraction[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONTRACTIONS, JSON.stringify(contractions));
    } catch {
      // Storage might be full or unavailable
      console.error('Failed to save contractions to localStorage');
    }
  },

  getSettings: (): Settings => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) return defaultSettings;
      const parsed = JSON.parse(data);
      if (!isValidSettings(parsed)) return defaultSettings;
      return { ...defaultSettings, ...parsed };
    } catch {
      return defaultSettings;
    }
  },

  saveSettings: (settings: Settings): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      console.error('Failed to save settings to localStorage');
    }
  },

  getContacts: (): EmergencyContact[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONTACTS);
      if (!data) return [];
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isValidContact);
    } catch {
      return [];
    }
  },

  saveContacts: (contacts: EmergencyContact[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
    } catch {
      console.error('Failed to save contacts to localStorage');
    }
  },

  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
      try {
        localStorage.removeItem(key);
      } catch {
        // Ignore errors
      }
    });
  },
};
