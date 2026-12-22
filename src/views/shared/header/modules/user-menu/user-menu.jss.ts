import { Avatar, Box, ButtonBase, Popover, Typography } from '@mui/material';

import { styled } from '@mui/material/styles';

export const UserMenuButton = styled(ButtonBase)(({ theme }) => ({
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5),
  borderRadius: theme.spacing(3),
  '&:hover, &:focus-visible, &[aria-expanded="true"]': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
  },
}));

export const UserAvatar = styled(Avatar)(({ theme }) => ({
  width: 36,
  height: 36,
  fontSize: '18px',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
}));

export const UserMenuPopover = styled(Popover)(({ theme }) => ({
  '& .MuiPopover-paper': {
    // separates the menu from the cards below, which have the same background
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.spacing(1.5),
  },
}));

export const UserMenuContent = styled(Box)(() => ({
  width: '280px',
  maxWidth: '100%',
}));

export const UserInfo = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(2),
}));

export const UserInfoText = styled(Box)(() => ({
  minWidth: 0,
}));

export const UserName = styled(Typography)(() => ({
  fontWeight: 600,
  overflowWrap: 'anywhere',
}));

export const UserEmail = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '14px',
  overflowWrap: 'anywhere',
}));
