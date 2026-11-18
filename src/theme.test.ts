import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(join(__dirname, 'theme.css'), 'utf8');

/** Value of `--name` inside the first rule whose selector is `selector` (`:root` or `.dark`). */
function token(selector: string, name: string): string {
  const block =
    new RegExp(`^${selector.replace('.', '\\.')}\\s*\\{([^}]*)\\}`, 'm').exec(css)?.[1] ?? '';
  const value = new RegExp(`--${name}:\\s*([^;]+);`).exec(block)?.[1];
  if (!value) throw new Error(`--${name} not found in ${selector}`);
  return value.trim();
}

/** Relative luminance (WCAG) of an opaque `oklch(L C h)` colour, converted through linear sRGB. */
function luminance(value: string): number {
  const m = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/.exec(value);
  if (!m) throw new Error(`expected an opaque oklch(L C h) colour, got ${value}`);
  const [L, C, h] = m.slice(1).map(Number) as [number, number, number];
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const r = clamp(4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s);
  const g = clamp(-1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s);
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

describe('focus indicator contrast (WCAG 1.4.11)', () => {
  it('the helper matches a known pair (black on white is 21:1)', () => {
    expect(contrast('oklch(0 0 0)', 'oklch(1 0 0)')).toBeCloseTo(21, 5);
  });

  it('the helper handles coloured values (white on the light destructive red is about 5.3:1)', () => {
    expect(contrast('oklch(1 0 0)', 'oklch(0.55 0.192 25.351)')).toBeCloseTo(5.35, 1);
  });

  it.each([':root', '.dark'])('--ring against --background is at least 3:1 in %s', (selector) => {
    expect(contrast(token(selector, 'ring'), token(selector, 'background'))).toBeGreaterThanOrEqual(
      3
    );
  });

  // The focus outline is drawn in --primary in light mode and in white in dark mode.
  it('the focus outline against --background is at least 3:1 in both modes', () => {
    expect(
      contrast(token(':root', 'primary'), token(':root', 'background'))
    ).toBeGreaterThanOrEqual(3);
    expect(contrast('oklch(1 0 0)', token('.dark', 'background'))).toBeGreaterThanOrEqual(3);
  });

  it('no focus ring or outline is drawn at reduced opacity', () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(tsx|css)$/.test(name) && !name.includes('.test.')) files.push(p);
      }
    };
    walk(__dirname);
    const offenders = files.filter((f) =>
      /(?:ring|outline)-ring\/\d+/.test(readFileSync(f, 'utf8'))
    );
    expect(offenders).toEqual([]);
  });
});

describe('destructive colour contrast (WCAG 1.4.3)', () => {
  // Every surface the colour is drawn on as text: text-destructive is used for error messages.
  const surfaces = ['background', 'muted', 'card', 'popover', 'form-background'];

  describe.each([':root', '.dark'])('in %s', (selector) => {
    it.each(surfaces)('--destructive text on --%s is at least 4.5:1', (surface) => {
      expect(
        contrast(token(selector, 'destructive'), token(selector, surface))
      ).toBeGreaterThanOrEqual(4.5);
    });

    it('--destructive-foreground on a --destructive fill is at least 4.5:1', () => {
      expect(
        contrast(token(selector, 'destructive-foreground'), token(selector, 'destructive'))
      ).toBeGreaterThanOrEqual(4.5);
    });
  });
});
