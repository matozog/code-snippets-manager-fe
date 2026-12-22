import { Box, IconButton, Paper, Typography, styled } from '@mui/material';

export const LoginPageContainer = styled('main')(({ theme }) => ({
  boxSizing: 'border-box',
  height: '100%',
  display: 'flex',
  overflowY: 'auto',
  padding: theme.spacing(8, 2),
}));

export const ThemeToggleButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(1.5),
  right: theme.spacing(2),
  color: theme.palette.text.secondary,
}));

export const LoginCard = styled(Paper)(({ theme }) => ({
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(3),
  // auto margins center the card and, unlike align-items, keep its top reachable on short screens
  margin: 'auto',
  maxWidth: 420,
  width: '100%',
  padding: theme.spacing(5, 4),
  textAlign: 'center',
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 16,
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(4, 2.5),
  },
}));

export const LoginLogo = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 56,
  height: 56,
  borderRadius: 14,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
}));

export const LoginTitle = styled(Typography)(({ theme }) => ({
  fontSize: '28px',
  fontWeight: 500,
  marginBottom: theme.spacing(1),
})) as typeof Typography;

export const CodePreview = styled('pre')(({ theme }) => ({
  boxSizing: 'border-box',
  width: '100%',
  margin: 0,
  padding: theme.spacing(1.5, 2),
  // wraps instead of scrolling: a scrollable box would take keyboard focus although it is only decorative
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
  textAlign: 'left',
  fontFamily: 'ui-monospace,SFMono-Regular,SF Mono,Consolas,Liberation Mono,Menlo,monospace',
  fontSize: '13px',
  lineHeight: 1.7,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 8,
  backgroundColor: theme.palette.background.default,
}));

export const CodeKeyword = styled('span')(({ theme }) => ({ color: theme.palette.primary.main }));

export const CodeString = styled('span')(({ theme }) => ({ color: theme.palette.secondary.main }));

export const FeaturesList = styled('ul')(({ theme }) => ({
  width: '100%',
  margin: 0,
  padding: 0,
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  textAlign: 'left',
}));

export const FeatureItem = styled('li')(({ theme }) => ({
  ...theme.typography.body1,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  color: theme.palette.text.secondary,
  '& svg': {
    fontSize: '20px',
    color: theme.palette.secondary.main,
  },
}));

export const GoogleButtonContainer = styled(Box)({
  minHeight: 44,
  // the Google iframe is light only, in a dark color scheme browsers would paint a white box behind it
  colorScheme: 'light',
});
