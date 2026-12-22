import { render, screen } from '@testing-library/react';

import App from './App';
import { AxiosResponse } from 'axios';
import { Provider } from 'react-redux';
import { createAppStore } from './store/config/store';
import { createAuthState } from './store/reducers/auth/auth.slice';
import { fakeIdToken } from './test-utils';
import { THEME_STORAGE_KEY } from './store/reducers/theme/theme.utils';
import { requestAxios } from './store/services/http.service';
import userEvent from '@testing-library/user-event';

const renderApp = (idToken: string | null) => {
  const store = createAppStore({ auth: createAuthState(idToken) });
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
  return store;
};

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test('shows only the sign-in page to a signed-out user', () => {
  renderApp(null);

  expect(screen.getByRole('heading', { name: 'Snippets Manager' })).toBeInTheDocument();
  expect(screen.getByText(/sign in to store, search and organize/i)).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Add new snippet' })).not.toBeInTheDocument();
});

test('shows the application to a signed-in user and returns to sign-in page after signing out', async () => {
  vi.spyOn(requestAxios, 'get').mockResolvedValue({ data: [], status: 200 } as AxiosResponse);
  const store = renderApp(fakeIdToken());

  expect(screen.getByRole('button', { name: 'Add new snippet' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Alice' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Sign out' }));

  expect(store.getState().auth.idToken).toBeNull();
  expect(screen.getByText(/sign in to store, search and organize/i)).toBeInTheDocument();
});

test.each([
  ['sign-in page', null],
  ['application header', fakeIdToken()],
])('switches between the dark and light theme from the %s', async (_place, idToken) => {
  vi.spyOn(requestAxios, 'get').mockResolvedValue({ data: [], status: 200 } as AxiosResponse);
  renderApp(idToken);
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

  await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');

  await userEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
});

test('starts in the stored light theme', () => {
  localStorage.setItem(THEME_STORAGE_KEY, 'light');
  renderApp(null);

  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
});

test('switches the theme from the header with the keyboard and keeps the focus', async () => {
  vi.spyOn(requestAxios, 'get').mockResolvedValue({ data: [], status: 200 } as AxiosResponse);
  renderApp(fakeIdToken());

  // the previous action, so the next Tab has to reach the toggle
  screen.getByRole('button', { name: 'Add new snippet' }).focus();
  await userEvent.tab();
  expect(screen.getByRole('button', { name: 'Switch to light theme' })).toHaveFocus();

  await userEvent.keyboard('{Enter}');
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toHaveFocus();
});

test('switches the theme from the mobile menu', async () => {
  vi.stubGlobal('matchMedia', (media: string) => ({
    media,
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  vi.spyOn(requestAxios, 'get').mockResolvedValue({ data: [], status: 200 } as AxiosResponse);
  renderApp(fakeIdToken());
  expect(screen.queryByRole('button', { name: 'Switch to light theme' })).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
  await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));

  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});
