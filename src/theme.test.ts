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

/** Relative luminance of an achromatic `oklch(L 0 0)` colour: linear sRGB equals L cubed. */
function luminance(value: string): number {
  const m = /^oklch\(\s*([\d.]+)\s+0\s+0\s*\)$/.exec(value);
  if (!m) throw new Error(`expected an achromatic opaque oklch() colour, got ${value}`);
  return Number(m[1]) ** 3;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

describe('focus indicator contrast (WCAG 1.4.11)', () => {
  it('the helper matches a known pair (black on white is 21:1)', () => {
    expect(contrast('oklch(0 0 0)', 'oklch(1 0 0)')).toBeCloseTo(21, 5);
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
