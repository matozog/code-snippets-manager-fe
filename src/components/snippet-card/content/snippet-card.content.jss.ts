import { Box, Typography } from '@mui/material';

import { styled } from '@mui/material/styles';

export const SnippetCardContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isPreview',
})<{ isPreview?: boolean }>(({ theme, isPreview }) => ({
  boxSizing: 'border-box',
  padding: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
  height: '100%',
  // many tags or a low screen make the whole preview scroll instead of squeezing the code out
  overflowY: isPreview ? 'auto' : 'hidden',
}));

export const SnippetInfoContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isPreview',
})<{ isPreview?: boolean }>(({ theme, isPreview }) => ({
  width: '100%',
  flex: isPreview ? '1 0 auto' : 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  [theme.breakpoints.up('sm')]: {
    gap: theme.spacing(1),
  },
}));

export const SnippetImageContainer = styled(Box)(() => ({
  width: '120px',
  float: 'left',
}));

export const SnippetDescription = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isImage',
})<{ isImage?: boolean }>(({ theme, isImage }) => ({
  height: '100%',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  [theme.breakpoints.up(400)]: {
    width: isImage ? 'calc(100% - 120px)' : '100%',
  },
}));

export const SnippetTitleContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
}));

export const SnippetActionContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexShrink: 0,
  // aligns the icons with the edge of the content despite the padding of the buttons
  marginRight: theme.spacing(-0.5),
}));

export const SnippetTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  [theme.breakpoints.down('sm')]: {
    fontSize: '22px',
  },
  fontSize: '24px',
}));

export const SnippetContent = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(1),
  textAlign: 'justify',
}));

export const SnippetContentOverflow = styled(Box)(({ theme }) => ({
  width: '100%',
  height: '100%',
  position: 'absolute',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center',
  background: `linear-gradient(transparent 20%, ${theme.palette.background.default} 75%)`,
  zIndex: 1200,
}));

export const SnippetCode = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isPreview',
})<{ isPreview?: boolean }>(({ isPreview }) => ({
  flex: isPreview ? '1 0 200px' : 1,
  minHeight: 0,
  width: '100%',
  display: 'flex',
  overflow: 'hidden',
  position: 'relative',
}));

export const SnippetProperties = styled(Box)(() => ({ display: 'flex', flexShrink: 0 }));

export const SnippetSummary = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'isShortened',
})<{ isShortened?: boolean }>(({ theme, isShortened }) => ({
  ...theme.typography.body2,
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1),
  ...(isShortened
    ? { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }
    : // a long description scrolls, so it does not push the code out of the preview
      { maxHeight: '120px', overflowY: 'auto', overflowWrap: 'anywhere', whiteSpace: 'pre-line' }),
}));

export const SnippetDetails = styled(Box)(({ theme }) => ({
  display: 'flex',
  margin: `${theme.spacing(1)} 0`,
  gap: theme.spacing(1),
  flexWrap: 'wrap',
  overflowY: 'auto',
}));
