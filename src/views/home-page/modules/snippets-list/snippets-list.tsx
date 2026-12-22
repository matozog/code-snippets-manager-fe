import { changeFilters, clearFilters } from 'src/store/reducers/filters/filters.slice';
import { useAppDispatch, useAppSelector } from 'src/store/config/store';

import CodeIcon from '@mui/icons-material/Code';
import EmptyState from 'src/components/empty-state/empty-state';
import { FC, useRef } from 'react';
import { ICodeSnippet } from 'src/types/models';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import SnippetCard from 'src/components/snippet-card/snippet-card';
import { SnippetsListContainer } from './snippet-list.jss';
import { selectVisibleSnippets } from 'src/store/reducers/snippets/selectors';
import { useNavigate } from 'react-router';

interface ISnippetListProps {
  onClickSnippet?: (codeSnippet: ICodeSnippet | null) => void;
  onClickCopySnippet?: (content: string) => void;
  onClickRemoveSnippet?: (snippetId?: number) => void;
  onClickTag?: (tagName: string) => void;
}

const SnippetsList: FC<ISnippetListProps> = ({
  onClickSnippet,
  onClickRemoveSnippet,
  onClickCopySnippet,
  onClickTag,
}) => {
  const snippetsList = useAppSelector(selectVisibleSnippets);
  const selectedTags = useAppSelector((state) => state.snippetsFilters.tags);
  const isLoaded = useAppSelector((state) => state.snippetsData.isLoaded);
  const hasSnippets = useAppSelector((state) => state.snippetsData.snippets.length > 0);
  const listRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleClickClear = () => {
    dispatch(clearFilters());
    dispatch(changeFilters({ keyword: '' }));
    // the clicked button disappears, without this keyboard users would start again from the top of the page
    listRef.current?.focus();
  };

  const emptyStateRenderer = () => {
    if (hasSnippets) {
      return (
        <EmptyState
          icon={<SearchOffIcon />}
          title="No results"
          description="No snippet matches your search and filters."
          actionText="Clear search and filters"
          onClickAction={handleClickClear}
        />
      );
    }

    return (
      <EmptyState
        icon={<CodeIcon />}
        title="No snippets yet"
        description="Save your first piece of code to find it here later."
        actionText="Add your first snippet"
        onClickAction={() => navigate('/new-snippet')}
      />
    );
  };

  return (
    <SnippetsListContainer ref={listRef} tabIndex={-1} role="region" aria-label="Snippets">
      {isLoaded && !snippetsList.length && emptyStateRenderer()}
      {snippetsList.map((codeSnippet) => (
        <SnippetCard
          key={codeSnippet.idSnippet}
          codeSnippet={codeSnippet}
          onClickReadMoreButton={onClickSnippet}
          onClickCopySnippet={onClickCopySnippet}
          onClickRemoveSnippet={onClickRemoveSnippet}
          selectedTags={selectedTags}
          onClickTag={onClickTag}
        />
      ))}
    </SnippetsListContainer>
  );
};

export default SnippetsList;
