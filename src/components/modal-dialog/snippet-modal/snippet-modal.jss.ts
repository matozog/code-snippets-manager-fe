import { Box, styled } from '@mui/material';

export const SnippetDialogContent = styled(Box)(({ theme }) => ({
  // position: 'absolute',
  // top: '50%',
  // left: '50%',
  // transform: 'translate(-50%, -50%)',
  // width: '90%',
  // height: '70%',
  height: '100%',
  minWidth: '70%',
  // overflow: 'hidden',
  // [theme.breakpoints.up('sm')]: {
  //   width: '70%',
  // },
  border: `2px solid ${theme.palette.divider}`,
  // p: 4,
}));
