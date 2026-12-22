import { TextareaAutosize } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledTextArea = styled(TextareaAutosize)(({ theme }) => ({
  padding: theme.spacing(1.5),
  // the same border as the outlined MUI inputs
  border: `1px solid ${alpha(theme.palette.text.primary, 0.23)}`,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: 'transparent',
  color: theme.palette.text.primary,
  font: 'inherit',
  '&::placeholder': {
    color: theme.palette.text.secondary,
    opacity: 1,
  },
}));
