import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

const configDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '.storybook');

/**
 * Runs every story in a real browser and fails it on accessibility violations.
 * Needs Chromium: `npx playwright install chromium`. Set PLAYWRIGHT_CHROMIUM_PATH to use a
 * Chromium that is already on the machine instead.
 */
const storyProject = (theme: 'light' | 'dark') => ({
  plugins: [tailwindcss(), storybookTest({ configDir })],
  test: {
    name: `stories-${theme}`,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({
        launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined },
      }),
      instances: [{ browser: 'chromium' as const }],
    },
    setupFiles: [`.storybook/vitest.setup.${theme}.ts`],
  },
});

export default defineConfig({
  test: {
    projects: [
      {
        plugins: [react()],
        test: {
          name: 'unit',
          environment: 'jsdom',
          setupFiles: ['src/test-setup.ts'],
          include: ['src/**/*.test.{ts,tsx}', 'deploy/**/*.test.ts', 'docs/**/*.test.ts'],
        },
      },
      storyProject('light'),
      storyProject('dark'),
    ],
  },
});
