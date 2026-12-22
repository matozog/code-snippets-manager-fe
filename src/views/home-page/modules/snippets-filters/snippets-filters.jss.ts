import { Box, ButtonBase } from '@mui/material';
import { styled } from '@mui/material/styles';

export const SnippetsFiltersContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  flexShrink: 0,
  width: `calc(100% - ${theme.spacing(4)})`,
  margin: theme.spacing(2),
  [theme.breakpoints.up('md')]: {
    flexShrink: 1,
    width: '25%',
    maxHeight: `calc(100% - ${theme.spacing(4)})`,
    marginBottom: 'auto',
    // on short screens the panel scrolls on its own, like the list next to it
    '& > .MuiPaper-root': {
      overflowY: 'auto',
    },
  },
}));

export const FiltersToggle = styled(ButtonBase)(({ theme }) => ({
  ...theme.typography.body1,
  width: '100%',
  gap: theme.spacing(2),
  padding: theme.spacing(1.5),
  '&.Mui-focusVisible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: '-2px',
    borderRadius: theme.spacing(1.5),
  },
}));

export const CollapseFiltersComponent = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
});

export const FiltersControlsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(2),
  gap: theme.spacing(1.5),
}));
