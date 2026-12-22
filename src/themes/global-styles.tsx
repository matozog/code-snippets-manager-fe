import { GlobalStyles } from '@mui/material';

const AppGlobalStyles = () => (
  <GlobalStyles
    styles={({ palette }) => ({
      html: { colorScheme: palette.mode },
      body: { backgroundColor: palette.background.default, color: palette.text.primary },
      // the editor's own punctuation color is barely visible on the dark background
      '.w-tc-editor .token.punctuation': { color: `${palette.text.secondary} !important` },
      '::-webkit-scrollbar-track': { background: palette.background.default },
      '::-webkit-scrollbar-thumb': { background: palette.text.secondary },
      '::-webkit-scrollbar-thumb:hover': { background: palette.text.primary },
    })}
  />
);

export default AppGlobalStyles;
