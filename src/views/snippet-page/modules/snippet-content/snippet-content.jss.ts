import { Box, styled } from '@mui/material';

export const SnippetContentContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  width: `calc(50% - ${theme.spacing(4)})`,
  margin: theme.spacing(2),
  [theme.breakpoints.down('md')]: {
    width: `calc(100% - ${theme.spacing(4)})`,
  },
  // the editor has the color of the page, the outline marks its edges without changing the layout
  '& > .MuiPaper-root': {
    outline: `1px solid ${theme.palette.divider}`,
  },
}));
