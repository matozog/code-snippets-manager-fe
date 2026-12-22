import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { TThemeMode, loadStoredThemeMode } from './theme.utils';

interface IThemeState {
  mode: TThemeMode;
}

export const themeSlice = createSlice({
  name: 'theme',
  initialState: (): IThemeState => ({ mode: loadStoredThemeMode() }),
  reducers: {
    themeModeChanged: (state, action: PayloadAction<TThemeMode>) => {
      state.mode = action.payload;
    },
  },
});

export const { themeModeChanged } = themeSlice.actions;

export default themeSlice.reducer;
