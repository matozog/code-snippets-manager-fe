import { FC } from 'react';
import { StyledChip } from './chip.jss';

interface IMuiChipProps {
  name: string;
  onDelete?: () => void;
  variant?: 'filled' | 'outlined';
  size?: 'small' | 'medium';
}

const MuiChip: FC<IMuiChipProps> = ({ name, onDelete, variant, size }) => {
  return <StyledChip label={name} onDelete={onDelete} variant={variant} size={size} />;
};

export default MuiChip;
