---
'@mylightison/a11y-logger-ui': minor
---

Make the edge of controls visible: a new `--control` colour token (3:1 or more against the page, cards and fields, in light and dark mode) is now the border of outline buttons, Input, Select and Textarea. Buttons with `aria-disabled` are now dimmed and take no pointer events, like disabled ones, but keep keyboard focus. The `cancel` Button variant is now the same as `outline` and is deprecated, and `AlertDialogCancel` defaults to `outline`.
