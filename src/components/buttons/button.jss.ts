import { Box, Button, styled } from '@mui/material';

export const MuiButtonComp = styled(Button)(({ theme, variant }) => ({
  textTransform: 'none',
  ...(variant !== 'contained' && {
    color: theme.palette.text.primary,
  }),
}));

export const ButtonContent = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(2),
}));
