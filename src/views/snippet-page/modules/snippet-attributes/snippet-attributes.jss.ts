import { Box, styled } from '@mui/material';

export const SnippetAttributesWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  width: `calc(50% - ${theme.spacing(4)})`,
  margin: theme.spacing(2),
  [theme.breakpoints.down('md')]: {
    width: `calc(100% - ${theme.spacing(4)})`,
  },
  [theme.breakpoints.up('md')]: {
    marginBottom: 'auto',
    maxHeight: `calc(100% - ${theme.spacing(4)})`,
    // the page itself does not scroll, so a panel higher than the window has to
    '& > .MuiPaper-root': {
      overflowY: 'auto',
    },
  },
}));

export const SnippetAttributesContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  paddingBottom: theme.spacing(2),
  width: '100%',
  gap: theme.spacing(2),
}));

export const SnippetTags = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  paddingTop: theme.spacing(2),
  gap: theme.spacing(2),
}));

export const NewTagControls = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
}));
