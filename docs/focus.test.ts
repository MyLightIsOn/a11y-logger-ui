import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { focusRules } from './focus.js';

const themeCss = readFileSync(join(__dirname, '../src/theme.css'), 'utf8');

describe('focusRules', () => {
  it('reads the dashed outline from the real stylesheet', () => {
    expect(focusRules(themeCss)).toEqual({
      style: 'dashed',
      width: '4px',
      offset: '4px',
      colour: { light: 'var(--color-primary)', dark: 'white' },
      hover: { width: '2px', offset: '4px' },
    });
  });

  it('says what is missing when the rule changes shape', () => {
    expect(() => focusRules('a { color: red; }')).toThrow('focus rule is missing outline-style');
  });
});
