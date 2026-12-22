import { Box, ButtonBase, styled } from '@mui/material';

export const BurgerMenuContainer = styled(Box, { shouldForwardProp: (prop) => prop !== 'isOpen' })<{
  isOpen: boolean;
}>(({ isOpen, theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  position: 'absolute',
  top: '70px',
  width: '100%',
  background: theme.palette.background.paper,
  zIndex: 900,
  // separates the menu from the cards below, which have the same background
  boxShadow: isOpen ? `0 1px 0 ${theme.palette.divider}, ${theme.shadows[8]}` : 'none',
  '&:last-of-type': {
    marginBottom: '2px',
  },
}));

export const BurgerMenuButton = styled(ButtonBase, { shouldForwardProp: (prop) => prop !== 'isOpen' })<{
  isOpen: boolean;
}>(({ isOpen, theme }) => ({
  height: isOpen ? '50px' : '0',
  // items of a closed menu must not be reachable with the keyboard
  visibility: isOpen ? 'visible' : 'hidden',
  width: '100%',
  justifyContent: 'flex-start',
  overflow: 'hidden',
  transition: 'height 0.3s ease-out, visibility 0.3s',
  font: 'inherit',
  padding: `0 ${theme.spacing(4)}`,
  '&:hover, &:focus-visible': {
    backgroundColor: theme.palette.action.hover,
  },
}));

export const BurgerMenuLabel = styled(Box)(({ theme }) => ({ marginLeft: theme.spacing(2) }));
