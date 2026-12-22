import { FC } from 'react';
import { StyledTagChip } from './tag-chip.jss';

interface ITagChipProps {
  name: string;
  isSelected?: boolean;
  onClick?: () => void;
  onDelete?: () => void;
}

const TagChip: FC<ITagChipProps> = ({ name, isSelected, onClick, onDelete }) => {
  return (
    <StyledTagChip
      label={`#${name}`}
      // long names are cut off
      title={name}
      size="small"
      isSelected={isSelected}
      aria-pressed={onClick ? !!isSelected : undefined}
      onClick={onClick}
      onDelete={onDelete}
    />
  );
};

export default TagChip;
