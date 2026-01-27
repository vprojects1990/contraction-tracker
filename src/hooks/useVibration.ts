import { useCallback } from 'react';
import { useSettings } from '../contexts/SettingsContext';

export function useVibration() {
  const { settings } = useSettings();

  const vibrate = useCallback((pattern: number | number[] = 50) => {
    if (!settings.vibrationEnabled) return;
    if (!('vibrate' in navigator)) return;

    try {
      navigator.vibrate(pattern);
    } catch {
      // Vibration not supported or failed
    }
  }, [settings.vibrationEnabled]);

  return { vibrate };
}
