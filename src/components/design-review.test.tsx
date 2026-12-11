import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Button, buttonVariants } from './button.js';
import { Input } from './input.js';
import { PageCard } from './page-card.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select.js';
import { StatusBadge } from './status-badge.js';
import { Textarea } from './textarea.js';

const classesOf = (element: HTMLElement) => element.className.split(' ');

describe('44px controls', () => {
  test.each(['default', 'lg'] as const)('the %s button is 44px tall', (size) => {
    expect(buttonVariants({ size }).split(' ')).toContain('h-11');
  });

  test.each(['icon', 'icon-lg'] as const)('the %s button is 44px square', (size) => {
    expect(buttonVariants({ size }).split(' ')).toContain('size-11');
  });

  test('button labels are 14px, and the extra small size stays 12px', () => {
    render(<Button>Save</Button>);
    expect(classesOf(screen.getByRole('button'))).toContain('text-sm');
    expect(buttonVariants({ size: 'xs' })).toContain('text-xs');
  });

  test('input, select trigger and select item are 44px', () => {
    render(
      <>
        <Input aria-label="Name" />
        <Select open>
          <SelectTrigger aria-label="Severity">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="high">High</SelectItem>
          </SelectContent>
        </Select>
      </>
    );
    expect(classesOf(screen.getByLabelText('Name', { selector: 'input' }))).toContain('h-11');
    const trigger = document.querySelector<HTMLElement>('[data-slot="select-trigger"]')!;
    expect(classesOf(trigger)).toContain('data-[size=default]:h-11');
    expect(classesOf(screen.getByRole('option', { name: 'High' }))).toContain('min-h-11');
  });
});

describe('form controls look the same', () => {
  test.each([
    ['input', <Input key="i" aria-label="Control" />],
    ['textarea', <Textarea key="t" aria-label="Control" />],
    [
      'select trigger',
      <Select key="s">
        <SelectTrigger aria-label="Control">
          <SelectValue />
        </SelectTrigger>
      </Select>,
    ],
  ])('%s has the form fill, a 4px radius and no shadow', (_name, element) => {
    render(element);
    const classes = classesOf(screen.getByLabelText('Control'));
    expect(classes).toContain('bg-form-background');
    expect(classes).toContain('rounded-[4px]');
    expect(classes).not.toContain('shadow-xs');
  });
});

describe('titles and status text', () => {
  test('the PageCard title is 18px semibold', () => {
    render(<PageCard title="Filters">Body</PageCard>);
    expect(classesOf(screen.getByRole('heading'))).toEqual(
      expect.arrayContaining(['text-lg', 'font-semibold'])
    );
  });

  // The tint is pale in both modes, so the text has to be dark in both.
  test('StatusBadge text does not follow the primary colour', () => {
    render(<StatusBadge tone="blue" label="Open" />);
    const classes = classesOf(screen.getByText('Open'));
    expect(classes).toEqual(expect.arrayContaining(['text-foreground', 'dark:text-background']));
    expect(classes).not.toContain('text-primary');
  });
});
