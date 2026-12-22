import { Paper, styled } from '@mui/material';

export const StyledPaper = styled(Paper)(({ theme }) => ({
  boxSizing: 'border-box',
  width: '100%',
  borderRadius: theme.spacing(1.5),
  overflow: 'hidden',
}));
