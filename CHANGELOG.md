# @mylightison/a11y-logger-ui

## 0.8.1

### Patch Changes

- e0ae33e: DataTable headers look the same whether or not the column sorts (foreground, medium weight), and sort buttons are 44px tall.

## 0.8.0

### Minor Changes

- f7ecea0: Design review changes. These change how existing screens look:
  
  - The primary and focus ring colour is now indigo.
  - Default and large buttons, icon buttons (`icon`, `icon-lg`), Input, Select trigger and Select items are 44px tall. Button labels are 14px.
  - Input, Textarea and Select trigger share one fill, a 4px radius and no shadow.
  - PageCard titles are 18px.
  - StatusBadge text no longer follows the primary colour.
  - The secondary colour is now distinct from the page background (secondary Button and Badge).
  
  New: `Checkbox`.

## 0.7.0

### Minor Changes

- 9608c78: Add a `loading` prop to Button. A spinner takes the place of the icon (or goes before the text when there is none), the text stays so the button keeps its size, and a press does nothing while it runs. The button is not disabled, so it keeps keyboard focus, and it is marked `aria-busy`. The spinner stands still when the person prefers reduced motion.

## 0.6.0

### Minor Changes

- e05c144: Make the edge of controls visible, and give the outline variant a transparent fill and the secondary variant a visible edge: a new `--control` colour token (3:1 or more against the page, cards and fields, in light and dark mode) is now the border of outline and secondary buttons, Input, Select and Textarea. Outline buttons are transparent, so they take the colour of what they sit on; secondary buttons keep their grey fill and gain the edge. Buttons with `aria-disabled` are now dimmed and take no pointer events, like disabled ones, but keep keyboard focus. The `cancel` Button variant is now the same as `outline` and is deprecated, and `AlertDialogCancel` defaults to `outline`.

## 0.5.0

### Minor Changes

- aa04760: Add an optional `icon` prop to Button, AlertDialogAction and AlertDialogCancel, with `iconPosition` (`start` or `end`) to put it before or after the text. The icon is decoration, hidden from screen readers; with `asChild` it goes inside the child element. DataTable's retry button now shows a refresh icon and the dialog footer's Close button an X.

## 0.4.0

### Minor Changes

- 674178d: Add the `ai-outline` Button variant: the AI border and text on a tinted fill, for an AI action that sits quietly beside other buttons. The solid `ai` variant is unchanged.

## 0.3.1

### Patch Changes

- 2a61ea5: Darken the `--ai` colour in light and dark mode so AI text on the AI tint reaches 4.5:1 (it was 4.36:1 and 4.29:1).

## 0.3.0

### Minor Changes

- f24c4b3: Add SeverityBadge (four levels, each with its own solid shape) and StatusBadge (six tones). Both take their words as a `label` prop so apps can translate them. DialogContent and DialogFooter gain a `closeLabel` prop for the Close button text.
- f24c4b3: Add PageCard, the container page content sits in, and DataTable, a table with sortable headings, optional pages, and loading, error and empty states.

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
