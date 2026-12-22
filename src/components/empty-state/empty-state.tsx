import { EmptyStateContainer, EmptyStateTitle } from './empty-state.jss';
import { FC, ReactElement } from 'react';

import MuiButton from '../buttons/button';
import { Typography } from '@mui/material';

interface IEmptyStateProps {
  icon: ReactElement;
  title: string;
  description: string;
  actionText: string;
  onClickAction: () => void;
}

const EmptyState: FC<IEmptyStateProps> = ({ icon, title, description, actionText, onClickAction }) => {
  return (
    <EmptyStateContainer>
      {icon}
      <EmptyStateTitle variant="h2">{title}</EmptyStateTitle>
      <Typography>{description}</Typography>
      <MuiButton text={actionText} variant="contained" onClick={onClickAction} />
    </EmptyStateContainer>
  );
};

export default EmptyState;
