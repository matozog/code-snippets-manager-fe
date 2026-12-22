import { PaletteOptions } from '@mui/material/styles';

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  // MUI uses `dark` as the hover background, a lighter shade keeps the dark label readable
  primary: { main: '#8B9CFF', dark: '#A9B6FF', contrastText: '#0F1117' },
  secondary: { main: '#4FD1B5', contrastText: '#0F1117' },
  error: { main: '#F87171' },
  background: { default: '#0F1117', paper: '#181B24' },
  text: { primary: '#E6E8EF', secondary: '#9AA3B5' },
  divider: '#2A2F3D',
};
