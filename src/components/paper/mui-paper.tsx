import { FC, PropsWithChildren } from 'react';

import { StyledPaper } from './mui-paper.jss';

export interface MuiPaperProps extends PropsWithChildren {
  style?: React.CSSProperties;
}

const MuiPaper: FC<MuiPaperProps> = ({ children, style }) => {
  return (
    <StyledPaper variant="outlined" style={style}>
      {children}
    </StyledPaper>
  );
};

export default MuiPaper;
