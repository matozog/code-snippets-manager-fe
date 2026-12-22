import { FC, ReactElement } from 'react';
import { IconButton, Tooltip } from '@mui/material';

interface IMuiIconButtonProps {
  // tooltip text, also the accessible name of the button
  label: string;
  icon: ReactElement;
  onClick?: () => void;
  size?: 'small' | 'medium';
}

const MuiIconButton: FC<IMuiIconButtonProps> = ({ label, icon, onClick, size = 'medium' }) => {
  return (
    <Tooltip title={label}>
      <IconButton aria-label={label} onClick={onClick} size={size} color="inherit">
        {icon}
      </IconButton>
    </Tooltip>
  );
};

export default MuiIconButton;
