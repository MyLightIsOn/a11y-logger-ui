---
'@mylightison/a11y-logger-ui': minor
---

Add Card, Badge, Textarea, Switch, Tabs and Dialog, moved from the web app. The focus ring on Badge, Textarea, Switch and Tabs is now drawn at full opacity instead of 50%.

Fix the contrast of the destructive colour. `--destructive` was 4.07:1 (light) and 4.21:1 (dark) as text, under the 4.5:1 AA minimum; it is now at least 4.7:1 on every surface in both modes (light `oklch(0.55 …)`, dark `oklch(0.62 …)`). A new `--destructive-foreground` token (white in light mode, black in dark mode) is used for text on destructive fills, so the destructive Button and Badge now use `text-destructive-foreground` instead of a fixed white. In dark mode these are a lighter red with black text.
