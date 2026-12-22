import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ModalContainer = styled(Box)(({ theme }) => ({
  boxSizing: 'border-box',
  position: 'absolute',
  top: '50%',
  left: '50%',
  maxHeight: '90%',
  transform: 'translate(-50%, -50%)',
  overflow: 'hidden',
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.spacing(1.5),
  outline: 'none',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  },
}));
