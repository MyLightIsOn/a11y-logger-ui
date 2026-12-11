import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { contrast, token as tokenIn } from '../docs/colour.js';

const css = readFileSync(join(__dirname, 'theme.css'), 'utf8');

/** Value of `--name` in `:root` or `.dark`. */
function token(selector: string, name: string): string {
  return tokenIn(css, selector === '.dark' ? 'dark' : 'light', name);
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

describe('AI colour contrast (WCAG 1.4.3)', () => {
  // --ai is the text and border colour of AI-generated content. It sits on --ai-background, which is
  // translucent in light mode, so the check uses its full-strength colour: the lightest surface the
  // text can be drawn on, and what tools that ignore transparency measure.
  const tint = 'oklch(0.943 0.025 268.845)';

  it.each([':root', '.dark'])('--ai text on the AI tint is at least 4.5:1 in %s', (selector) => {
    expect(contrast(token(selector, 'ai'), tint)).toBeGreaterThanOrEqual(4.5);
  });

  it('the AI tint in the stylesheet is the one the test uses, so the check stays honest', () => {
    expect(token('.dark', 'ai-background')).toBe(tint);
    expect(token(':root', 'ai-background')).toMatch(/^oklch\(0\.943 0\.025 268\.845 \/ 0\.45\)$/);
  });
});

describe('control border contrast (WCAG 1.4.11)', () => {
  // The edge of a button, input or select is what tells people it is there. It sits on the page, a card or a field.
  const surfaces = ['background', 'card', 'form-background'];

  describe.each([':root', '.dark'])('in %s', (selector) => {
    it.each(surfaces)('--control against --%s is at least 3:1', (surface) => {
      expect(contrast(token(selector, 'control'), token(selector, surface))).toBeGreaterThanOrEqual(
        3
      );
    });
  });
});

describe('primary and secondary colours', () => {
  it.each([':root', '.dark'])('--primary and --ring are the same indigo in %s', (selector) => {
    expect(token(selector, 'ring')).toBe(token(selector, 'primary'));
    expect(token(selector, 'primary')).toMatch(/^oklch\(\S+ 0\.1\d+ 27\d/);
  });

  describe.each([':root', '.dark'])('in %s', (selector) => {
    it.each(['background', 'card'])('--primary text on --%s is at least 4.5:1', (surface) => {
      expect(contrast(token(selector, 'primary'), token(selector, surface))).toBeGreaterThanOrEqual(
        4.5
      );
    });

    it.each(['primary', 'secondary'])('text on a --%s fill is at least 4.5:1', (fill) => {
      expect(
        contrast(token(selector, `${fill}-foreground`), token(selector, fill))
      ).toBeGreaterThanOrEqual(4.5);
    });

    it.each(['background', 'card'])('the --secondary fill differs from --%s', (surface) => {
      expect(contrast(token(selector, 'secondary'), token(selector, surface))).toBeGreaterThan(1.1);
    });
  });
});
