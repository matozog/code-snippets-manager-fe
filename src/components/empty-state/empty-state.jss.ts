import { Box, Typography } from '@mui/material';

import { styled } from '@mui/material/styles';

export const EmptyStateContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(2),
  margin: 'auto',
  padding: theme.spacing(4),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  '& > .MuiSvgIcon-root': {
    fontSize: '56px',
  },
}));

export const EmptyStateTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: '22px',
  fontWeight: 600,
}));
