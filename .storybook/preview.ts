import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';

import './preview.css';

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    // Dark mode is a `dark` class on <html>, as in the apps.
    withThemeByClassName({
      themes: { light: '', dark: 'dark' },
      defaultTheme: 'light',
    }),
  ],
  parameters: {
    // The page background comes from the theme's --background token.
    backgrounds: { disable: true },
    controls: { expanded: true },
    // Report accessibility violations as failures in the Accessibility panel and in story tests.
    a11y: { test: 'error' },
  },
};

export default preview;
