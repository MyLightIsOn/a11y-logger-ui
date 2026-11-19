# a11y-logger-ui

The A11y Logger design system: the UI components and design tokens shared by the web app
(`a11y-logger-cloud`) and the browser extension (`a11y-logger-extension`). Storybook documents every
component and is the place to build and inspect them.

The plan and its decisions are in [issue #1](https://github.com/MyLightIsOn/a11y-logger-ui/issues/1).

## Working on the package

```sh
npm install
npm run storybook     # component workbench at http://localhost:6006
npm test              # unit, axe and token contrast tests (jsdom, fast)
npm run test:stories  # every story in a real browser, light and dark, with axe checks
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

## Documentation pages

The pages in Storybook come from two places.

- Guidance for a component sits in the `description` of its story file, so it changes in the same PR as the component.
- Everything else is MDX in `docs/`: the introduction, the getting-started pages, the contributing guide and the foundations pages (colour, typography, radius, spacing, focus).

The foundations tables are built from `src/theme.css` and from the real components, so they change when the code does. Do not type a colour, size or contrast ratio into a page by hand. `docs/colour.ts` holds the contrast maths and is shared with `src/theme.test.ts`.

When you write a page that uses the blocks in `docs/blocks/`, wrap them in `<Unstyled>`. Without it Storybook's own docs styles override the Tailwind classes. Nothing in `docs/` is published with the package.

## Storybook on Vercel

Storybook is deployed by the `a11y-logger-ui` Vercel project: every PR gets a preview and a merge to
`main` updates production. `vercel.json` sets the build (`npm run build-storybook`, output
`storybook-static`) and `proxy.ts` puts a basic-auth login in front of every path, using the
`STORYBOOK_USER` and `STORYBOOK_PASSWORD` environment variables set in the Vercel project. If either
is missing the site refuses every request, so it is never left open by accident.

Vercel Authentication (the team login) is switched off for this project, because the login is meant
for people without a Vercel account.

## Releasing a change

Versions follow [semantic versioning](https://semver.org) and are managed with
[Changesets](https://github.com/changesets/changesets).

1. In any PR that changes what the package ships, run `npm run changeset`. Choose patch (a fix),
   minor (a new component or prop) or major (a breaking change) and write one line describing the
   change for the changelog. Commit the file it creates in `.changeset/`. CI fails without one.
2. When the PR merges to `main`, the Release workflow opens or updates a PR titled
   "Version Packages". It collects the waiting changesets into the version bump and `CHANGELOG.md`.
3. Merging "Version Packages" publishes the new version to GitHub Packages and tags the release.

A PR that changes nothing in the published package (docs, stories, CI) can record that with
`npx changeset --empty`.

## Using the package in an app

The package is published privately to GitHub Packages as `@mylightison/a11y-logger-ui`. The app
needs React 19, Tailwind CSS 4, `radix-ui` and `lucide-react` installed.

Tell npm where the scope lives with an `.npmrc` in the app's repo:

```ini
@mylightison:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

`NODE_AUTH_TOKEN` is a GitHub personal access token (classic) with the `read:packages` scope. Set
it in your shell, in the app's CI secrets and in its Vercel project's environment variables. Then:

```sh
npm install @mylightison/a11y-logger-ui
```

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
