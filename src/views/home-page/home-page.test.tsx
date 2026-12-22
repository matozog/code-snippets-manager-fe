import { render, screen, within } from '@testing-library/react';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { AxiosResponse } from 'axios';
import HomePage from './home-page';
import { ICodeSnippet } from 'src/types/models';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { MemoryRouter } from 'react-router';
import { Provider } from 'react-redux';
import { changeFilters } from 'src/store/reducers/filters/filters.slice';
import { createAppStore } from 'src/store/config/store';
import { requestAxios } from 'src/store/services/http.service';
import userEvent from '@testing-library/user-event';

const debounce: ICodeSnippet = {
  idSnippet: 1,
  name: 'Debounce',
  description: '',
  content: 'const a = 1;',
  favorite: false,
  programmingLanguage: 'javascript',
  type: 'Function',
  addedFrom: 'Local',
  addedDate: '2026-10-10',
  tags: [{ name: 'js' }],
};

const renderHomePage = () => {
  const store = createAppStore();
  render(
    <Provider store={store}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </LocalizationProvider>
    </Provider>,
  );
  return store;
};

const mockSnippets = (snippets: ICodeSnippet[]) =>
  vi.spyOn(requestAxios, 'get').mockResolvedValue({ data: snippets, status: 200 } as AxiosResponse);

afterEach(() => {
  vi.restoreAllMocks();
});

test('invites to add the first snippet only after an empty collection has loaded', async () => {
  mockSnippets([]);
  renderHomePage();
  expect(screen.queryByText('No snippets yet')).not.toBeInTheDocument();

  expect(await screen.findByText('No snippets yet')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Add your first snippet' })).toBeInTheDocument();
});

test('does not claim the collection is empty when it could not be loaded', async () => {
  vi.spyOn(requestAxios, 'get').mockRejectedValue(new Error('Network Error'));
  const store = renderHomePage();

  await vi.waitFor(() => expect(store.getState().snippetsData.error).not.toBeNull());
  expect(screen.queryByText('No snippets yet')).not.toBeInTheDocument();
});

test('clears the search and the filters when nothing matches them', async () => {
  mockSnippets([debounce]);
  const store = renderHomePage();
  store.dispatch(changeFilters({ keyword: 'missing', favourite: true }));

  await userEvent.click(await screen.findByRole('button', { name: 'Clear search and filters' }));

  expect(await screen.findByText('Debounce')).toBeInTheDocument();
  expect(screen.queryByText('No results')).not.toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Snippets' })).toHaveFocus();
  expect(store.getState().snippetsFilters).toMatchObject({ keyword: '', favourite: false });
});

test('copies and removes a snippet with the keyboard', async () => {
  const user = userEvent.setup();
  mockSnippets([debounce]);
  const remove = vi.spyOn(requestAxios, 'delete').mockResolvedValue({ status: 204 } as AxiosResponse);
  renderHomePage();

  (await screen.findByRole('button', { name: 'Copy' })).focus();
  await user.keyboard('{Enter}');
  expect(await navigator.clipboard.readText()).toBe('const a = 1;');

  await user.tab();
  expect(screen.getByRole('button', { name: 'Edit' })).toHaveFocus();
  await user.tab();
  expect(screen.getByRole('button', { name: 'Delete' })).toHaveFocus();
  await user.keyboard('{Enter}');

  await user.click(within(await screen.findByRole('presentation')).getByRole('button', { name: 'Ok' }));
  expect(remove).toHaveBeenCalledTimes(1);
  expect(await screen.findByText('No snippets yet')).toBeInTheDocument();
});
