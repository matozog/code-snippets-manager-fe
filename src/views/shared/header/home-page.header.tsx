import { ActionContainer, HeaderContainer, SearchContainer, StyledLogo } from './home-page.header.jss';
import { useAppDispatch, useAppSelector } from 'src/store/config/store';
import { useLocation, useNavigate } from 'react-router';
import { useMediaQuery, useTheme } from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import { ChangeEvent } from 'react';
import MuiButton from 'src/components/buttons/button';
import MuiIconButton from 'src/components/buttons/icon-button/icon-button';
import SearchBox from 'src/components/search-box/search-box';
import UserMenu from './modules/user-menu/user-menu';
import { changeFilters } from 'src/store/reducers/filters/filters.slice';

const NEW_SNIPPET_LABEL = 'New snippet';

const HomePageHeader = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const inputValue = useAppSelector((state) => state.snippetsFilters.keyword);
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  // the keyword filters only the list on the home page
  const isSearchVisible = pathname === '/';

  const handleChangeSearchboxValue = (event: ChangeEvent<HTMLInputElement>) =>
    dispatch(changeFilters({ keyword: event.target.value }));

  const handleClickNewSnippet = () => navigate('/new-snippet');

  return (
    <HeaderContainer>
      <StyledLogo to="/" aria-label="Snippets Manager">
        {isMobileScreen ? 'SM' : 'Snippets Manager'}
      </StyledLogo>
      {isSearchVisible && (
        <SearchContainer>
          <SearchBox
            id="home-page-searchbox"
            placeholder={isMobileScreen ? 'Search…' : 'Search snippets…'}
            onChange={handleChangeSearchboxValue}
            value={inputValue}
          />
        </SearchContainer>
      )}
      <ActionContainer>
        {isMobileScreen ? (
          <MuiIconButton label={NEW_SNIPPET_LABEL} icon={<AddIcon />} onClick={handleClickNewSnippet} />
        ) : (
          <MuiButton
            text={NEW_SNIPPET_LABEL}
            variant="contained"
            icon={<AddIcon />}
            iconPlace="left"
            onClick={handleClickNewSnippet}
          />
        )}
        {user && <UserMenu user={user} />}
      </ActionContainer>
    </HeaderContainer>
  );
};

export default HomePageHeader;
