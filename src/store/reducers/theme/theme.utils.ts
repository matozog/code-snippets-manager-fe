export type TThemeMode = 'dark' | 'light';

export const DEFAULT_THEME_MODE: TThemeMode = 'dark';

// index.html reads the same key to paint the right background before the application loads
export const THEME_STORAGE_KEY = 'snippets-manager.theme';

// storage can be unavailable (private mode, blocked site data), the choice then lasts until the page is reloaded
export const loadStoredThemeMode = (): TThemeMode => {
  try {
    const mode = localStorage.getItem(THEME_STORAGE_KEY);
    if (mode === 'dark' || mode === 'light') return mode;
  } catch {
    // ignore
  }
  return DEFAULT_THEME_MODE;
};

export const storeThemeMode = (mode: TThemeMode) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // ignore
  }
};
