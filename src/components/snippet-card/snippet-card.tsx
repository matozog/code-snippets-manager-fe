import { FC } from 'react';
import { ICodeSnippet } from 'src/types/models';
import MuiPaper from '../paper/mui-paper';
import SnippetCardContent from './content/snippet-card.content';
import { SnippetCardWrapper } from './snippet-card.jss';

interface ISnippetCardProps {
  codeSnippet: ICodeSnippet;
  onClickReadMoreButton?: (codeSnippet: ICodeSnippet | null) => void;
  onClickCopySnippet?: (content: string) => void;
  onClickRemoveSnippet?: (snippetId?: number) => void;
  selectedTags?: string[];
  onClickTag?: (tagName: string) => void;
}

const SnippetCard: FC<ISnippetCardProps> = ({
  codeSnippet,
  onClickReadMoreButton,
  onClickCopySnippet,
  onClickRemoveSnippet,
  selectedTags,
  onClickTag,
}) => {
  return (
    <SnippetCardWrapper>
      <MuiPaper style={{ height: 'inherit' }}>
        <SnippetCardContent
          codeSnippet={codeSnippet}
          onClickReadMoreButton={onClickReadMoreButton}
          withReadmore
          onClickCopySnippet={onClickCopySnippet}
          onClickRemoveSnippet={onClickRemoveSnippet}
          selectedTags={selectedTags}
          onClickTag={onClickTag}
        />
      </MuiPaper>
    </SnippetCardWrapper>
  );
};

export default SnippetCard;
