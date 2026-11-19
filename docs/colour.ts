/**
 * Colour maths shared by the docs pages and by src/theme.test.ts, so the contrast numbers shown in
 * Storybook are the same ones the tests enforce. Not part of the published package.
 */

export type Mode = 'light' | 'dark';

const SELECTORS: Record<Mode, string> = { light: ':root', dark: '.dark' };

/** Every `--name: value` declaration inside the first rule whose selector is `:root` or `.dark`. */
export function tokensFor(css: string, mode: Mode): Record<string, string> {
  const selector = SELECTORS[mode].replace('.', '\\.');
  const block = new RegExp(`^${selector}\\s*\\{([^}]*)\\}`, 'm').exec(css)?.[1] ?? '';
  const tokens: Record<string, string> = {};
  for (const [, name, value] of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    if (name && value) tokens[name] = value.trim();
  }
  return tokens;
}

/** Value of `--name` in a mode, or an error naming what is missing. */
export function token(css: string, mode: Mode, name: string): string {
  const value = tokensFor(css, mode)[name];
  if (!value) throw new Error(`--${name} not found in ${SELECTORS[mode]}`);
  return value;
}

const OPAQUE_OKLCH = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/;

/** True for an `oklch(L C h)` colour with no alpha, the only kind a contrast ratio can describe. */
export function isOpaque(value: string): boolean {
  return OPAQUE_OKLCH.test(value);
}

/** WCAG relative luminance of an opaque `oklch(L C h)` colour, converted through linear sRGB. */
export function luminance(value: string): number {
  const match = OPAQUE_OKLCH.exec(value);
  if (!match) throw new Error(`expected an opaque oklch(L C h) colour, got ${value}`);
  const [L, C, h] = match.slice(1).map(Number) as [number, number, number];
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}

/** WCAG contrast ratio between two opaque colours, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}
