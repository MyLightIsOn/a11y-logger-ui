import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks';
import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';
import { useEffect, useState, type ReactNode } from 'react';
import { themes } from 'storybook/theming';

import './preview.css';

const isDark = () => document.documentElement.classList.contains('dark');

/** Docs pages follow the theme switch. Without this they stay white while the components go dark. */
function ThemedDocsContainer({
  children,
  ...props
}: DocsContainerProps & { children?: ReactNode }) {
  const [dark, setDark] = useState(isDark);
  useEffect(() => {
    const observer = new MutationObserver(() => setDark(isDark()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  return (
    <DocsContainer {...props} theme={dark ? themes.dark : themes.light}>
      {children}
    </DocsContainer>
  );
}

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
    docs: { container: ThemedDocsContainer },
    // The page background comes from the theme's --background token.
    backgrounds: { disable: true },
    controls: { expanded: true },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Getting started',
          ['Developers', 'Designers'],
          'Contributing',
          'Foundations',
          ['Colour', 'Typography', 'Radius', 'Spacing and sizes', 'Focus'],
          'Components',
        ],
      },
    },
    // Report accessibility violations as failures in the Accessibility panel and in story tests.
    a11y: { test: 'error' },
  },
};

export default preview;
