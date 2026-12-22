import { THEME_STORAGE_KEY, loadStoredThemeMode } from './theme.utils';

import { createAppStore } from 'src/store/config/store';
import { toggleThemeMode } from './theme.thunks';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

test('uses the dark theme by default', () => {
  expect(createAppStore().getState().theme.mode).toBe('dark');
});

test('ignores an unknown stored value', () => {
  localStorage.setItem(THEME_STORAGE_KEY, 'pink');
  expect(loadStoredThemeMode()).toBe('dark');
});

test('uses the dark theme when storage cannot be read', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  expect(loadStoredThemeMode()).toBe('dark');
});

test('remembers the chosen theme', () => {
  const store = createAppStore();

  store.dispatch(toggleThemeMode());
  expect(store.getState().theme.mode).toBe('light');
  expect(createAppStore().getState().theme.mode).toBe('light');

  store.dispatch(toggleThemeMode());
  expect(createAppStore().getState().theme.mode).toBe('dark');
});

test('switches the theme even when storage is unavailable', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  const store = createAppStore();

  store.dispatch(toggleThemeMode());
  expect(store.getState().theme.mode).toBe('light');
});
