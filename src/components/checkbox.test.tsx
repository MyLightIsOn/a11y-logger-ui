import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Checkbox } from './checkbox.js';
import { Label } from './label.js';

describe('Checkbox', () => {
  test('a labelled checkbox has no axe violations', async () => {
    const { container } = render(
      <>
        <Checkbox id="agree" />
        <Label htmlFor="agree">I agree</Label>
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('clicking the label checks it and reports the change', async () => {
    const onCheckedChange = vi.fn();
    render(
      <>
        <Checkbox id="agree" onCheckedChange={onCheckedChange} />
        <Label htmlFor="agree">I agree</Label>
      </>
    );
    await userEvent.click(screen.getByText('I agree'));
    expect(screen.getByRole('checkbox', { name: 'I agree' })).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  test('space toggles it from the keyboard', async () => {
    render(<Checkbox aria-label="Select" />);
    await userEvent.tab();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  test('an indeterminate checkbox is announced as mixed', () => {
    render(<Checkbox aria-label="Select all" checked="indeterminate" />);
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed');
  });

  test('a disabled checkbox cannot be checked', async () => {
    render(<Checkbox aria-label="Select" disabled />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  test('gets the dashed focus outline', () => {
    render(<Checkbox aria-label="Select" />);
    expect(screen.getByRole('checkbox')).toHaveClass('a11y-focus');
  });
});
