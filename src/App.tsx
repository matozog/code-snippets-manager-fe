import { useAppDispatch, useAppSelector } from './store/config/store';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import AppGlobalStyles from './themes/global-styles';
import AppRoutes from './app.routes';
import { GOOGLE_CLIENT_ID } from './store/config/constants';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { HashRouter } from 'react-router';
import HomePageHeader from './views/shared/header/home-page.header';
import { LocalizationProvider } from '@mui/x-date-pickers';
import LoginPage from './views/login-page/login-page';
import MuiBackdrop from './components/backdrop/mui-backdrop';
import MuiSnackbar from './components/snackbar/snackbar';
import { ThemeProvider } from '@mui/material/styles';
import { appThemes } from './themes/app.theme';
import { hideNotification } from './store/reducers/common/common.slice';
import { useEffect } from 'react';

function App() {
  const { isOpen, message, type } = useAppSelector((state) => state.common.notifyProps);
  const isLoading = useAppSelector((state) => state.snippetsData.isLoading);
  const isSignedIn = useAppSelector((state) => !!state.auth.idToken);
  const themeMode = useAppSelector((state) => state.theme.mode);

  const dispatch = useAppDispatch();

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  // keeps the parts of index.html painted before the application loads in line with the theme
  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', appThemes[themeMode].palette.background.default);
  }, [themeMode]);

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <ThemeProvider theme={appThemes[themeMode]}>
        <AppGlobalStyles />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <MuiSnackbar isOpen={isOpen} handleClose={() => dispatch(hideNotification())} type={type} message={message} />
          {/* the whole application is available only to signed-in users */}
          {isSignedIn ? (
            <HashRouter>
              <HomePageHeader />
              <AppRoutes />
            </HashRouter>
          ) : (
            <LoginPage />
          )}
          <MuiBackdrop isOpen={isLoading} />
        </LocalizationProvider>
      </ThemeProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
