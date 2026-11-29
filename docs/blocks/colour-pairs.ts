/** The colour pairings the Colour page measures. Tokens are looked up in theme.css for each mode. */

export type Side = { token: string } | { value: string; label: string };

export interface Pair {
  /** What the pairing is used for, in plain words. */
  use: string;
  foreground: Side;
  background: Side;
  /** 4.5 for text (WCAG 1.4.3), 3 for borders and focus indicators (WCAG 1.4.11). */
  threshold: 3 | 4.5;
}

const white: Side = { value: 'oklch(1 0 0)', label: 'white' };

export const TEXT_PAIRS: Pair[] = [
  {
    use: 'Body text',
    foreground: { token: 'foreground' },
    background: { token: 'background' },
    threshold: 4.5,
  },
  {
    use: 'Secondary text on the page',
    foreground: { token: 'muted-foreground' },
    background: { token: 'background' },
    threshold: 4.5,
  },
  {
    use: 'Secondary text on a card',
    foreground: { token: 'muted-foreground' },
    background: { token: 'card' },
    threshold: 4.5,
  },
  {
    use: 'Text on a card',
    foreground: { token: 'card-foreground' },
    background: { token: 'card' },
    threshold: 4.5,
  },
  {
    use: 'Text in a menu or popover',
    foreground: { token: 'popover-foreground' },
    background: { token: 'popover' },
    threshold: 4.5,
  },
  {
    use: 'Default button',
    foreground: { token: 'primary-foreground' },
    background: { token: 'primary' },
    threshold: 4.5,
  },
  {
    use: 'Secondary button',
    foreground: { token: 'secondary-foreground' },
    background: { token: 'secondary' },
    threshold: 4.5,
  },
  {
    use: 'Hovered or selected item',
    foreground: { token: 'accent-foreground' },
    background: { token: 'accent' },
    threshold: 4.5,
  },
  {
    use: 'Destructive button and badge',
    foreground: { token: 'destructive-foreground' },
    background: { token: 'destructive' },
    threshold: 4.5,
  },
  {
    use: 'Success button',
    foreground: { token: 'success-foreground' },
    background: { token: 'success' },
    threshold: 4.5,
  },
  {
    use: 'AI button (fixed white text)',
    foreground: white,
    background: { token: 'ai' },
    threshold: 4.5,
  },
  {
    use: 'Error text on the page',
    foreground: { token: 'destructive' },
    background: { token: 'background' },
    threshold: 4.5,
  },
  {
    use: 'Error text on a card',
    foreground: { token: 'destructive' },
    background: { token: 'card' },
    threshold: 4.5,
  },
  {
    use: 'Success text on the page (button hover)',
    foreground: { token: 'success' },
    background: { token: 'background' },
    threshold: 4.5,
  },
  {
    use: 'Success text on a card',
    foreground: { token: 'success' },
    background: { token: 'card' },
    threshold: 4.5,
  },
  {
    use: 'AI text on the page (button hover)',
    foreground: { token: 'ai' },
    background: { token: 'background' },
    threshold: 4.5,
  },
  {
    use: 'AI text on a card',
    foreground: { token: 'ai' },
    background: { token: 'card' },
    threshold: 4.5,
  },
];

export const UI_PAIRS: Pair[] = [
  {
    use: 'Focus ring',
    foreground: { token: 'ring' },
    background: { token: 'background' },
    threshold: 3,
  },
  {
    use: 'Focus outline in light mode (drawn in the primary colour)',
    foreground: { token: 'primary' },
    background: { token: 'background' },
    threshold: 3,
  },
  {
    use: 'Border of a card, table or separator',
    foreground: { token: 'border' },
    background: { token: 'background' },
    threshold: 3,
  },
  {
    use: 'Border of an outline button, on the page',
    foreground: { token: 'control' },
    background: { token: 'background' },
    threshold: 3,
  },
  {
    use: 'Border of a control on a card',
    foreground: { token: 'control' },
    background: { token: 'card' },
    threshold: 3,
  },
  {
    use: 'Border of an input',
    foreground: { token: 'control' },
    background: { token: 'form-background' },
    threshold: 3,
  },
];
