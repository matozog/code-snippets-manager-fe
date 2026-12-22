import { Box, useMediaQuery, useTheme } from '@mui/material';
import { CSSProperties, FC, useRef } from 'react';
import {
  SnippetActionContainer,
  SnippetCardContainer,
  SnippetCode,
  SnippetContentOverflow,
  SnippetDescription,
  SnippetDetails,
  SnippetImageContainer,
  SnippetInfoContainer,
  SnippetProperties,
  SnippetTitle,
  SnippetTitleContainer,
  TagsChipContainer,
  TagsContainer,
} from './snippet-card.content.jss';

import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CustomCodeEditor from 'src/components/code-editor/code-editor';
import CustomDivider from 'src/components/custom-divider/custom-divider';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { ICodeSnippet } from 'src/types/models';
import MuiChip from 'src/components/chip/chip';
import MuiIconButton from 'src/components/buttons/icon-button/icon-button';
import OptionsButton from 'src/components/buttons/options-button/options-button';
import ReadMoreButton from 'src/components/buttons/read-more/read-more';
import { useIsOverflow } from 'src/hooks/useOverflow';
import { useNavigate } from 'react-router';

interface ISnippetCardContentProps {
  codeSnippet: ICodeSnippet | null;
  onClickReadMoreButton?: (codeSnippet: ICodeSnippet | null) => void;
  withReadmore?: boolean;
  editorStyles?: CSSProperties;
  onClickCopySnippet?: (content: string) => void;
  onClickRemoveSnippet?: (snippetId?: number) => void;
}

const SnippetCardContent: FC<ISnippetCardContentProps> = ({
  codeSnippet,
  onClickReadMoreButton,
  withReadmore = false,
  editorStyles,
  onClickCopySnippet,
  onClickRemoveSnippet,
}) => {
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isLowResolution = useMediaQuery(theme.breakpoints.down(400));
  const navigate = useNavigate();

  const { isOverflow: isOverflowContent } = useIsOverflow(contentRef);
  const { isHorizontalOverflow: isOverflowTags } = useIsOverflow(tagsRef);

  const handleOnClickReadMoreButton = () => {
    onClickReadMoreButton?.(codeSnippet);
  };

  if (!codeSnippet) return null;

  const { programmingLanguage, type, name, content, tags, img, idSnippet } = codeSnippet || {};

  return (
    <SnippetCardContainer>
      <SnippetInfoContainer withTags={tags.length > 0}>
        <SnippetProperties>
          {codeSnippet?.img && !isLowResolution && (
            <SnippetImageContainer>
              <Box
                component="img"
                sx={{
                  objectFit: 'fill',
                  height: 96,
                  width: 96,
                  marginRight: 8,
                  // maxHeight: { xs: 64, md: 120 },
                  // maxWidth: { xs: 64, md: 120 },
                }}
                src={img}
              />
            </SnippetImageContainer>
          )}
          <SnippetDescription isImage={!!codeSnippet?.img}>
            <SnippetTitleContainer>
              <SnippetTitle>{name}</SnippetTitle>
              {isMobile ? (
                <OptionsButton
                  menuItemList={[
                    { text: 'Copy', onClick: () => onClickCopySnippet?.(content || '') },
                    { text: 'Edit', onClick: () => navigate(`edit-snippet/${idSnippet}`) },
                    { text: 'Delete', onClick: () => onClickRemoveSnippet?.(idSnippet) },
                  ]}
                />
              ) : (
                <SnippetActionContainer>
                  <MuiIconButton
                    label="Copy"
                    size="small"
                    icon={<ContentCopyIcon />}
                    onClick={() => onClickCopySnippet?.(content || '')}
                  />
                  <MuiIconButton
                    label="Edit"
                    size="small"
                    icon={<EditIcon />}
                    onClick={() => navigate(`edit-snippet/${idSnippet}`)}
                  />
                  <MuiIconButton
                    label="Delete"
                    size="small"
                    icon={<DeleteIcon />}
                    onClick={() => onClickRemoveSnippet?.(idSnippet)}
                  />
                </SnippetActionContainer>
              )}
            </SnippetTitleContainer>
            <CustomDivider />
            <SnippetDetails>
              {programmingLanguage && <MuiChip name={programmingLanguage} variant="outlined" size="small" />}
              {type && <MuiChip name={type} variant="outlined" size="small" />}
            </SnippetDetails>
          </SnippetDescription>
        </SnippetProperties>
        <SnippetCode>
          {isOverflowContent && withReadmore && (
            <SnippetContentOverflow>
              <ReadMoreButton onClick={handleOnClickReadMoreButton} />
            </SnippetContentOverflow>
          )}
          <CustomCodeEditor
            ref={contentRef}
            code={content}
            language={programmingLanguage || 'js'}
            editable={false}
            styles={{ overflow: 'hidden', ...editorStyles }}
          />
        </SnippetCode>
      </SnippetInfoContainer>
      {tags.length > 0 && (
        <>
          <CustomDivider />
          <TagsContainer ref={tagsRef}>
            <TagsChipContainer isOverflow={isOverflowTags}>
              {tags.map((tag) => (
                <MuiChip key={tag.name} name={`# ${tag.name}`} />
              ))}
            </TagsChipContainer>
          </TagsContainer>
        </>
      )}
    </SnippetCardContainer>
  );
};

export default SnippetCardContent;
