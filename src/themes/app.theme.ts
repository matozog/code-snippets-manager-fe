import { PaletteOptions, Theme, createTheme } from '@mui/material/styles';

import { TThemeMode } from 'src/store/reducers/theme/theme.utils';
import { darkPalette } from './dark.theme';
import { lightPalette } from './light.theme';

const createAppTheme = (palette: PaletteOptions) =>
  createTheme({
    palette,
    spacing: 8,
    components: {
      MuiPaper: {
        styleOverrides: {
          // surfaces keep the exact palette color instead of the overlay MUI adds in dark mode
          root: { backgroundImage: 'none' },
        },
      },
    },
  });

export const appThemes: Record<TThemeMode, Theme> = {
  dark: createAppTheme(darkPalette),
  light: createAppTheme(lightPalette),
};
