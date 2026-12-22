import { FC } from 'react';
import { StyledChip } from './chip.jss';

interface IMuiChipProps {
  name: string;
  variant?: 'filled' | 'outlined';
  size?: 'small' | 'medium';
}

const MuiChip: FC<IMuiChipProps> = ({ name, variant, size }) => {
  return <StyledChip label={name} variant={variant} size={size} />;
};

export default MuiChip;
