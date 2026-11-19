import { describe, expect, it } from 'vitest';

import { contrast, isOpaque, luminance, token, tokensFor } from './colour.js';

const css = `
:root {
  --background: oklch(1 0 0);
  --ink: oklch(0 0 0);
  --translucent: oklch(1 0 0 / 10%);
}
.dark {
  --background: oklch(0 0 0);
}
`;

describe('tokensFor', () => {
  it('reads every declaration from the right block', () => {
    expect(tokensFor(css, 'light')).toEqual({
      background: 'oklch(1 0 0)',
      ink: 'oklch(0 0 0)',
      translucent: 'oklch(1 0 0 / 10%)',
    });
    expect(tokensFor(css, 'dark')).toEqual({ background: 'oklch(0 0 0)' });
  });

  it('names the token and block when one is missing', () => {
    expect(() => token(css, 'dark', 'ink')).toThrow('--ink not found in .dark');
  });
});

describe('contrast', () => {
  it('is 21:1 for black on white, in either order', () => {
    expect(contrast('oklch(0 0 0)', 'oklch(1 0 0)')).toBeCloseTo(21, 5);
    expect(contrast('oklch(1 0 0)', 'oklch(0 0 0)')).toBeCloseTo(21, 5);
  });

  it('is 1:1 for a colour against itself', () => {
    expect(contrast('oklch(0.55 0.192 25.351)', 'oklch(0.55 0.192 25.351)')).toBeCloseTo(1, 5);
  });

  it('matches a known coloured pair (white on the light destructive red)', () => {
    expect(contrast('oklch(1 0 0)', 'oklch(0.55 0.192 25.351)')).toBeCloseTo(5.35, 1);
  });

  it('gives mid grey a luminance of L cubed', () => {
    expect(luminance('oklch(0.5 0 0)')).toBeCloseTo(0.125, 4);
  });

  it('refuses colours with an alpha channel', () => {
    expect(isOpaque('oklch(1 0 0)')).toBe(true);
    expect(isOpaque('oklch(1 0 0 / 10%)')).toBe(false);
    expect(() => luminance('oklch(1 0 0 / 10%)')).toThrow('expected an opaque');
  });
});
