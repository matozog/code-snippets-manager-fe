import type { AppThunk } from 'src/store/config/store';
import { storeThemeMode } from './theme.utils';
import { themeModeChanged } from './theme.slice';

export const toggleThemeMode = (): AppThunk => (dispatch, getState) => {
  const mode = getState().theme.mode === 'dark' ? 'light' : 'dark';
  storeThemeMode(mode);
  dispatch(themeModeChanged(mode));
};
