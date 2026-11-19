# @mylightison/a11y-logger-ui

## 0.2.1

### Patch Changes

- 8c72e5a: Documentation only: Storybook gains an introduction, getting-started pages for developers and designers, a contributing guide, foundations pages (colour with measured contrast, typography, radius, spacing and focus) and usage guidance on every component page. No change to the published package.

## 0.2.0

### Minor Changes

- 7120518: Add Card, Badge, Textarea, Switch, Tabs and Dialog, moved from the web app. The focus ring on Badge, Textarea, Switch and Tabs is now drawn at full opacity instead of 50%.
  
  Fix the contrast of the destructive colour. `--destructive` was 4.07:1 (light) and 4.21:1 (dark) as text, under the 4.5:1 AA minimum; it is now at least 4.7:1 on every surface in both modes (light `oklch(0.55 …)`, dark `oklch(0.62 …)`). A new `--destructive-foreground` token (white in light mode, black in dark mode) is used for text on destructive fills, so the destructive Button and Badge now use `text-destructive-foreground` instead of a fixed white. In dark mode these are a lighter red with black text.

## 0.1.0

### Minor Changes

- 86bc3ed: First release: Button, Input, Label, Select and AlertDialog, the `cn` helper, and `theme.css` with the colour and radius tokens, focus rules and animations.
