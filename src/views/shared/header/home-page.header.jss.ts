import { Box } from '@mui/material';
import { Link } from 'react-router';
import { styled } from '@mui/material/styles';

export const HeaderContainer = styled('header')(({ theme }) => ({
  boxSizing: 'border-box',
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  color: theme.palette.text.primary,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
  height: '70px',
  width: '100%',
  padding: `0 ${theme.spacing(2)}`,
  [theme.breakpoints.down('sm')]: {
    gap: theme.spacing(1),
  },
}));

export const StyledLogo = styled(Link)(({ theme }) => ({
  color: 'inherit',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  fontSize: '20px',
  fontWeight: 600,
  padding: theme.spacing(1),
  borderRadius: theme.spacing(1),
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
  },
}));

export const SearchContainer = styled(Box)(() => ({
  flex: 1,
  minWidth: 0,
  maxWidth: '480px',
  margin: '0 auto',
  '& .MuiTextField-root': {
    width: '100%',
  },
}));

export const ActionContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  gap: theme.spacing(1),
  // keeps the actions on the right also on pages without the search box
  marginLeft: 'auto',
}));
