import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { isOpaque, tokensFor, type Mode } from '../colour.js';
import { TEXT_PAIRS, UI_PAIRS, type Side } from './colour-pairs.js';

const css = readFileSync(join(__dirname, '../../src/theme.css'), 'utf8');
const MODES: Mode[] = ['light', 'dark'];
const pairs = [...TEXT_PAIRS, ...UI_PAIRS];

const sides = (side: Side) => ('token' in side ? side.token : side.label);

describe('colour pairings on the Colour page', () => {
  it('lists each pairing once', () => {
    const uses = pairs.map((p) => p.use);
    expect(new Set(uses).size).toBe(uses.length);
  });

  describe.each(MODES)('in %s mode', (mode) => {
    const tokens = tokensFor(css, mode);

    it.each(pairs.map((p) => [p.use, p] as const))(
      '%s uses tokens that exist and can be measured',
      (_use, pair) => {
        for (const side of [pair.foreground, pair.background]) {
          const value = 'token' in side ? tokens[side.token] : side.value;
          expect(value, `${sides(side)} is not defined in ${mode} mode`).toBeDefined();
          expect(isOpaque(value as string), `${sides(side)} must be opaque to be measured`).toBe(
            true
          );
        }
      }
    );
  });
});
