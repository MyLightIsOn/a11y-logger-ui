# a11y-logger-ui

The A11y Logger design system: the UI components and design tokens shared by the web app
(`a11y-logger-cloud`), the browser extension (`a11y-logger-extension`) and the marketing site
(`a11y-logger-site`). Storybook documents every component and is the place to build and inspect them.

The plan and its decisions are in [issue #1](https://github.com/MyLightIsOn/a11y-logger-ui/issues/1).

## Working on the package

```sh
npm install
npm run storybook     # component workbench at http://localhost:6006
npm test              # unit, accessibility (axe) and token contrast tests
npm run type-check
npm run build         # writes dist/
```

Each component lives in `src/components` with its story and its tests beside it:

```
src/components/button.tsx
src/components/button.stories.tsx
src/components/button.test.tsx
```

Rules for code that ships in the package:

- Relative imports end in `.js` (`'../lib/cn.js'`), so the built files are valid ES modules.
- A component that uses state, effects, refs or event handlers of its own starts with
  `'use client';`. The build fails if a built file loses the directive.
- Use the package's own `cn` from `src/lib/cn.ts`, never an app's `@/lib/utils`.
- Export every public component from `src/index.ts`.

## Using the package in an app

The package is published privately to GitHub Packages as `@mylightison/a11y-logger-ui`. The app
needs React 19, Tailwind CSS 4, `radix-ui` and `lucide-react` installed.

In the app's main stylesheet, import the theme after Tailwind:

```css
@import 'tailwindcss';
@import '@mylightison/a11y-logger-ui/theme.css';
```

That one import brings in the colour and radius tokens for light and dark mode, the focus rules,
the enter and exit animations (`tw-animate-css`, so do not import that again in the app) and the
Tailwind classes the components use. Fonts are left to the app: load Geist however suits
the framework and set `--font-sans` in the app's own `@theme` block.

Then import components from the package:

```tsx
import { Button } from '@mylightison/a11y-logger-ui';
```

Dark mode is switched by a `dark` class on an ancestor element, usually `<html>`.
