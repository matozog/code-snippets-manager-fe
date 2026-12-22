import { Alert, Typography } from '@mui/material';
import {
  CodeKeyword,
  CodePreview,
  CodeString,
  FeatureItem,
  FeaturesList,
  GoogleButtonContainer,
  LoginCard,
  LoginLogo,
  LoginPageContainer,
  LoginTitle,
  ThemeToggleButton,
} from './login-page.jss';
import { CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { useAppDispatch, useAppSelector } from 'src/store/config/store';

import CodeIcon from '@mui/icons-material/Code';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { GOOGLE_CLIENT_ID } from 'src/store/config/constants';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import SearchIcon from '@mui/icons-material/Search';
import { showNotification } from 'src/store/reducers/common/common.slice';
import { signIn } from 'src/store/reducers/auth/auth.thunks';
import { useThemeToggle } from 'src/hooks/useThemeToggle';

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const { label: themeToggleLabel, Icon: ThemeIcon, toggle: toggleTheme } = useThemeToggle();

  const handleSuccess = ({ credential }: CredentialResponse) => {
    if (credential) dispatch(signIn(credential));
  };

  const handleError = () =>
    dispatch(showNotification({ type: 'error', message: 'Google sign-in failed. Please try again.' }));

  return (
    <LoginPageContainer>
      <ThemeToggleButton onClick={toggleTheme} aria-label={themeToggleLabel} title={themeToggleLabel}>
        <ThemeIcon />
      </ThemeToggleButton>
      <LoginCard elevation={0}>
        <LoginLogo>
          <CodeIcon fontSize="large" />
        </LoginLogo>
        <div>
          <LoginTitle variant="h1">Snippets Manager</LoginTitle>
          <Typography color="textSecondary">Sign in to store, search and organize your code snippets.</Typography>
        </div>
        <CodePreview aria-hidden="true">
          <CodeKeyword>const</CodeKeyword> snippet = <CodeString>&apos;never lost again&apos;</CodeString>;{'\n'}
          <CodeKeyword>await</CodeKeyword> snippets.save(snippet);
        </CodePreview>
        <FeaturesList>
          <FeatureItem>
            <SearchIcon /> Find any snippet in seconds
          </FeatureItem>
          <FeatureItem>
            <LocalOfferIcon /> Organize with tags
          </FeatureItem>
          <FeatureItem>
            <ContentCopyIcon /> Copy with one click
          </FeatureItem>
        </FeaturesList>
        {GOOGLE_CLIENT_ID ? (
          <GoogleButtonContainer>
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={handleError}
              theme={themeMode === 'dark' ? 'filled_black' : 'outline'}
              shape="pill"
              size="large"
              auto_select
            />
          </GoogleButtonContainer>
        ) : (
          <Alert severity="warning">Google sign-in is not configured (VITE_GOOGLE_CLIENT_ID is missing).</Alert>
        )}
      </LoginCard>
    </LoginPageContainer>
  );
};

export default LoginPage;
