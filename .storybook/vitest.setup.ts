import { setProjectAnnotations } from '@storybook/react-vite';
import * as a11yAddonAnnotations from '@storybook/addon-a11y/preview';
import { beforeAll } from 'vitest';

import * as projectAnnotations from './preview';

/** Applies the Storybook config (theme, accessibility rules) to stories run as tests. */
export function setUpStoryTests(theme: 'light' | 'dark') {
  const project = setProjectAnnotations([
    a11yAddonAnnotations,
    projectAnnotations,
    { initialGlobals: { theme } },
  ]);

  beforeAll(project.beforeAll);

  // Enter and exit animations are mid-way when the accessibility check runs, so a half-faded
  // overlay gives false contrast failures. Stop them for the tests only.
  beforeAll(() => {
    const style = document.createElement('style');
    style.textContent =
      '*, *::before, *::after { animation: none !important; transition: none !important; }';
    document.head.append(style);
  });
}
