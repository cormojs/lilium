import { createContext, useContext } from 'react';
import { DEFAULT_SETTINGS } from '../../shared/settings.ts';
import type { AppSettings } from '../../shared/types.ts';

export { DEFAULT_SETTINGS };

export interface SettingsContextValue {
  settings: AppSettings;
  updateSettings: (settings: AppSettings) => Promise<void>;
}

export const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  updateSettings: async () => {},
});

export function useSettings(): SettingsContextValue {
  return useContext(SettingsContext);
}
