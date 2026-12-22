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
  vi.unstubAllGlobals();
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

const mockSmallScreen = () =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: true,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

const withTags = (idSnippet: number, name: string, tags: string[]): ICodeSnippet => ({
  ...debounce,
  idSnippet,
  name,
  tags: tags.map((tag) => ({ name: tag })),
});

test('clicking a tag filters the list, clicking it again shows everything', async () => {
  mockSnippets([withTags(1, 'Debounce', ['js']), withTags(2, 'Cleanup', ['git'])]);
  renderHomePage();

  await userEvent.click(await screen.findByRole('button', { name: '#js' }));
  expect(screen.getByRole('button', { name: '#js' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.queryByText('Cleanup')).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: '#js' }));
  expect(screen.getByText('Cleanup')).toBeInTheDocument();
});

test('tags that do not fit on the card are available in the preview, which closes after choosing one', async () => {
  mockSnippets([withTags(1, 'Debounce', ['a', 'b', 'c', 'd', 'e', 'f'])]);
  const store = renderHomePage();

  const moreButton = await screen.findByRole('button', { name: 'Show all tags, 2 more' });
  expect(screen.queryByRole('button', { name: '#f' })).not.toBeInTheDocument();

  await userEvent.click(moreButton);
  await userEvent.click(screen.getByRole('button', { name: '#f' }));

  expect(store.getState().snippetsFilters.tags).toEqual(['f']);
  await vi.waitFor(() => expect(screen.queryByRole('button', { name: '#f' })).not.toBeInTheDocument());
});

test('on small screens the filters open with the keyboard and show how many are active', async () => {
  mockSmallScreen();
  const user = userEvent.setup();
  mockSnippets([debounce]);
  const store = renderHomePage();
  await screen.findByText('Debounce');

  const toggle = screen.getByRole('button', { name: 'Filters' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  toggle.focus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('combobox', { name: 'Tags' })).toBeInTheDocument();

  store.dispatch(changeFilters({ favourite: true, tags: ['js'] }));
  await user.click(screen.getByRole('button', { name: 'Hide filters' }));
  expect(screen.getByRole('button', { name: 'Filters (2)' })).toHaveFocus();
  expect(screen.queryByRole('combobox', { name: 'Tags' })).not.toBeInTheDocument();
});

test('small screens show two tags and mark a selected tag that is hidden', async () => {
  mockSmallScreen();
  mockSnippets([withTags(1, 'Debounce', ['a', 'b', 'c'])]);
  const store = renderHomePage();

  expect(await screen.findByRole('button', { name: 'Show all tags, 1 more' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '#b' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: '#c' })).not.toBeInTheDocument();

  store.dispatch(changeFilters({ tags: ['c'] }));
  expect(
    await screen.findByRole('button', { name: 'Show all tags, 1 more, including a selected one' }),
  ).toBeInTheDocument();
});

test('the description is visible on the card and in the preview', async () => {
  mockSnippets([{ ...withTags(1, 'Debounce', ['a', 'b', 'c', 'd', 'e']), description: 'Delays a call.' }]);
  renderHomePage();
  expect(await screen.findByText('Delays a call.')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Show all tags, 1 more' }));
  expect(within(screen.getByRole('presentation')).getByText('Delays a call.')).toBeInTheDocument();
});

test('choosing a tag in the filters panel filters the list', async () => {
  mockSnippets([withTags(1, 'Debounce', ['js']), withTags(2, 'Cleanup', ['git'])]);
  renderHomePage();
  await screen.findByText('Cleanup');

  await userEvent.click(screen.getByRole('combobox', { name: 'Tags' }));
  await userEvent.click(screen.getByRole('option', { name: 'js' }));

  expect(screen.getByText('Debounce')).toBeInTheDocument();
  expect(screen.queryByText('Cleanup')).not.toBeInTheDocument();
});
