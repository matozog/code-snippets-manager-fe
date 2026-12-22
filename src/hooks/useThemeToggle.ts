import { useAppDispatch, useAppSelector } from 'src/store/config/store';

import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { toggleThemeMode } from 'src/store/reducers/theme/theme.thunks';

// label and icon describe the theme the user switches to
export const useThemeToggle = () => {
  const dispatch = useAppDispatch();
  const isDark = useAppSelector((state) => state.theme.mode === 'dark');

  return {
    label: isDark ? 'Switch to light theme' : 'Switch to dark theme',
    Icon: isDark ? LightModeIcon : DarkModeIcon,
    toggle: () => dispatch(toggleThemeMode()),
  };
};
