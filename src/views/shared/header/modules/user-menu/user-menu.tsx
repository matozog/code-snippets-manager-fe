import { FC, KeyboardEvent, MouseEvent, useId, useState } from 'react';
import { ListItemIcon, ListItemText, MenuItem, MenuList } from '@mui/material';
import {
  UserAvatar,
  UserEmail,
  UserInfo,
  UserInfoText,
  UserMenuButton,
  UserMenuContent,
  UserMenuPopover,
  UserName,
} from './user-menu.jss';

import CustomDivider from 'src/components/custom-divider/custom-divider';
import { IAuthUser } from 'src/store/reducers/auth/auth.slice';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LogoutIcon from '@mui/icons-material/Logout';
import { signOut } from 'src/store/reducers/auth/auth.thunks';
import { useAppDispatch } from 'src/store/config/store';
import { useThemeToggle } from 'src/hooks/useThemeToggle';

interface IUserMenuProps {
  user: IAuthUser;
}

const UserMenu: FC<IUserMenuProps> = ({ user }) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const buttonId = useId();
  const menuId = useId();
  const dispatch = useAppDispatch();
  const { label: themeToggleLabel, Icon: ThemeIcon, toggle: toggleTheme } = useThemeToggle();
  const isOpen = !!anchorEl;

  const handleOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);

  const handleClose = () => setAnchorEl(null);

  const handleKeyDown = (event: KeyboardEvent) => {
    // a menu is a single tab stop, so Tab leaves it instead of being trapped inside
    if (event.key === 'Tab') {
      event.preventDefault();
      handleClose();
    }
  };

  const handleClickSignOut = () => {
    handleClose();
    dispatch(signOut());
  };

  const avatar = (
    <UserAvatar
      src={user.picture}
      alt=""
      // Google may refuse to serve the picture to requests that carry a referrer
      slotProps={{ img: { referrerPolicy: 'no-referrer' } }}
    >
      {user.name.charAt(0).toUpperCase()}
    </UserAvatar>
  );

  return (
    <>
      <UserMenuButton
        id={buttonId}
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={handleOpen}
      >
        {avatar}
        <KeyboardArrowDownIcon fontSize="small" />
      </UserMenuButton>
      {/* Popover instead of Menu, because the user details are not a menu item */}
      <UserMenuPopover
        open={isOpen}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <UserMenuContent>
          <UserInfo>
            {avatar}
            <UserInfoText>
              <UserName>{user.name}</UserName>
              {/* the name falls back to the email */}
              {user.email !== user.name && <UserEmail>{user.email}</UserEmail>}
            </UserInfoText>
          </UserInfo>
          <CustomDivider />
          <MenuList id={menuId} aria-labelledby={buttonId} autoFocusItem={isOpen} onKeyDown={handleKeyDown}>
            <MenuItem onClick={toggleTheme}>
              <ListItemIcon>
                <ThemeIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{themeToggleLabel}</ListItemText>
            </MenuItem>
            <MenuItem onClick={handleClickSignOut}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Sign out</ListItemText>
            </MenuItem>
          </MenuList>
        </UserMenuContent>
      </UserMenuPopover>
    </>
  );
};

export default UserMenu;
