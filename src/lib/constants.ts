// Shared constants used across the playground
import { type PlaygroundSettings } from '$lib/stores/settings';

// Default settings used when nothing is provided via URL or storage
export const defaultSettings: PlaygroundSettings = {
  mode: 'strict',
  solver: 'new',
  lints: 'all',
  optimizationLevel: 1,
  debugLevel: 1,
  outputFormat: 0,
  compilerRemarks: false,
};

export function getStorageKey(key: string): string {
  const appPath =
    typeof window === 'undefined'
      ? 'root'
      : window.location.pathname.split('/').filter(Boolean)[0] ?? 'root';

  return `luau-playground:${appPath}:${key}`;
}

// Key for localStorage persistence of settings
export const STORAGE_KEY = getStorageKey('settings');

// Key for localStorage persistence of editor/files state
export const PLAYGROUND_STORAGE_KEY = getStorageKey('state');

// Key for localStorage persistence of small UI state (panels, etc)
export const UI_STORAGE_KEY = getStorageKey('ui');

// Key for localStorage persistence of the editor keybindings preference
export const KEYBINDINGS_STORAGE_KEY = getStorageKey('keybindings');

// Filename used when working with a single default file
export const DEFAULT_FILENAME = 'main.luau';

// Current share-state format version
export const CURRENT_VERSION = 2;
