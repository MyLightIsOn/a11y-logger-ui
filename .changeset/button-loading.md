---
'@mylightison/a11y-logger-ui': minor
---

Add a `loading` prop to Button. A spinner takes the place of the icon (or goes before the text when there is none), the text stays so the button keeps its size, and a press does nothing while it runs. The button is not disabled, so it keeps keyboard focus, and it is marked `aria-busy`. The spinner stands still when the person prefers reduced motion.
