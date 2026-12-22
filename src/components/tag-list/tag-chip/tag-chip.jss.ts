import { alpha, styled } from '@mui/material/styles';

import { Chip } from '@mui/material';

export const StyledTagChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'isSelected',
})<{ isSelected?: boolean }>(({ theme, isSelected }) => {
  const { main, contrastText } = theme.palette.primary;

  return {
    // lets long names shrink with an ellipsis instead of widening the row
    minWidth: 0,
    maxWidth: '200px',
    color: isSelected ? contrastText : main,
    backgroundColor: isSelected ? main : alpha(main, 0.12),
    // a stronger tint would drop the contrast of the label below WCAG AA
    '&.MuiChip-clickable:hover': {
      backgroundColor: isSelected ? theme.palette.primary.dark : alpha(main, 0.18),
    },
    '&.Mui-focusVisible': {
      backgroundColor: isSelected ? main : alpha(main, 0.12),
      outline: `2px solid ${theme.palette.text.primary}`,
    },
    '& .MuiChip-deleteIcon': {
      color: alpha(main, 0.7),
      '&:hover': { color: main },
    },
  };
});
