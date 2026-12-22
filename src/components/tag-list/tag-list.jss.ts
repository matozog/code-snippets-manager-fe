import { Box, Chip } from '@mui/material';

import { styled } from '@mui/material/styles';

export const TagListContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isSingleRow',
})<{ isSingleRow?: boolean }>(({ theme, isSingleRow }) => ({
  display: 'flex',
  flexWrap: isSingleRow ? 'nowrap' : 'wrap',
  gap: theme.spacing(1),
  minWidth: 0,
}));

export const MoreTagsChip = styled(Chip)({
  flexShrink: 0,
});
