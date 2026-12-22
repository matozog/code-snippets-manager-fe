import { THEME_STORAGE_KEY } from 'src/store/reducers/theme/theme.utils';
import { appThemes } from './app.theme';
import { getContrastRatio } from '@mui/material/styles';
import indexHtml from '../../index.html?raw';

const WCAG_AA_CONTRAST = 4.5;

const { dark, light } = appThemes;

// index.html cannot import the palettes, so it repeats their colors
test('index.html uses the storage key and the colors of the themes', () => {
  const html = indexHtml.toLowerCase();
  const darkBackground = dark.palette.background.default.toLowerCase();
  const lightBackground = light.palette.background.default.toLowerCase();

  expect(html).toContain(`localstorage.getitem('${THEME_STORAGE_KEY}')`);
  expect(html).toContain(`name="theme-color" content="${darkBackground}"`);
  expect(html).toContain(`background: ${darkBackground}`);
  expect(html).toContain(`color: ${dark.palette.text.primary.toLowerCase()}`);
  expect(html).toContain(`background: ${lightBackground}`);
  expect(html).toContain(`.content = '${lightBackground}'`);
});

test.each([
  ['dark', dark],
  ['light', light],
])('contained buttons stay readable in the %s theme, also when hovered', (_mode, { palette }) => {
  const { main, dark: hovered, contrastText } = palette.primary;

  expect(getContrastRatio(contrastText, main)).toBeGreaterThanOrEqual(WCAG_AA_CONTRAST);
  expect(getContrastRatio(contrastText, hovered)).toBeGreaterThanOrEqual(WCAG_AA_CONTRAST);
});
