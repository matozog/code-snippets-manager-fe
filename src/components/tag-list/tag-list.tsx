import { MoreTagsChip, TagListContainer } from './tag-list.jss';

import { FC } from 'react';
import { ITag } from 'src/types/models';
import TagChip from './tag-chip/tag-chip';

interface ITagListProps {
  tags: ITag[];
  selectedTags?: string[];
  // limits the list to one row, the other tags are available through onClickMore
  maxVisible?: number;
  onClickTag?: (tagName: string) => void;
  onClickMore?: () => void;
  onDeleteTag?: (tagName: string) => void;
}

const TagList: FC<ITagListProps> = ({ tags, selectedTags, maxVisible, onClickTag, onClickMore, onDeleteTag }) => {
  const visibleTags = tags.slice(0, maxVisible);
  const hiddenTags = tags.slice(visibleTags.length);
  const hiddenCount = hiddenTags.length;
  const isHiddenTagSelected = hiddenTags.some(({ name }) => selectedTags?.includes(name));

  return (
    <TagListContainer isSingleRow={maxVisible !== undefined}>
      {visibleTags.map(({ name }) => (
        <TagChip
          key={name}
          name={name}
          isSelected={selectedTags?.includes(name)}
          onClick={onClickTag && (() => onClickTag(name))}
          onDelete={onDeleteTag && (() => onDeleteTag(name))}
        />
      ))}
      {hiddenCount > 0 && (
        <MoreTagsChip
          label={`+${hiddenCount}`}
          aria-label={`Show all tags, ${hiddenCount} more${isHiddenTagSelected ? ', including a selected one' : ''}`}
          size="small"
          color={isHiddenTagSelected ? 'primary' : 'default'}
          variant={isHiddenTagSelected ? 'filled' : 'outlined'}
          onClick={onClickMore}
        />
      )}
    </TagListContainer>
  );
};

export default TagList;
