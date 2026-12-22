import { FC, PropsWithChildren } from 'react';

import { StyledPaper } from './mui-paper.jss';

export interface MuiPaperProps extends PropsWithChildren {
  elevation?: number;
  variant?: 'elevation' | 'outlined';
  style?: React.CSSProperties;
}

const MuiPaper: FC<MuiPaperProps> = ({ elevation = 2, variant, children, style }) => {
  return (
    <StyledPaper elevation={elevation} variant={variant} style={style}>
      {children}
    </StyledPaper>
  );
};

export default MuiPaper;
