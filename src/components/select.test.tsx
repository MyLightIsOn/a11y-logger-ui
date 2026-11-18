import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Label } from './label.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select.js';

function Severity(props: React.ComponentProps<typeof Select>) {
  return (
    <>
      <Label htmlFor="severity">Severity</Label>
      <Select {...props}>
        <SelectTrigger id="severity">
          <SelectValue placeholder="Choose a severity" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="low">Low</SelectItem>
        </SelectContent>
      </Select>
    </>
  );
}

describe('Select', () => {
  test('a labelled select has no axe violations when closed', async () => {
    const { container } = render(<Severity />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('the trigger is a combobox named by its label', () => {
    render(<Severity />);
    const trigger = screen.getByRole('combobox', { name: 'Severity' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveTextContent('Choose a severity');
  });

  test('opens from the keyboard, and choosing an option reports and shows it', async () => {
    const onValueChange = vi.fn();
    render(<Severity onValueChange={onValueChange} />);
    const trigger = screen.getByRole('combobox', { name: 'Severity' });

    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(screen.getByRole('option', { name: 'Low' }));
    expect(onValueChange).toHaveBeenCalledWith('low');
    expect(trigger).toHaveTextContent('Low');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('a disabled select cannot be opened', () => {
    render(<Severity disabled />);
    expect(screen.getByRole('combobox', { name: 'Severity' })).toBeDisabled();
  });

  test('the focus ring is drawn at full opacity', () => {
    render(<Severity />);
    const classes = screen.getByRole('combobox', { name: 'Severity' }).className.split(' ');
    expect(classes).toContain('focus-visible:ring-ring');
  });

  test('the trigger can be made full width', () => {
    render(
      <Select>
        <SelectTrigger aria-label="Severity" className="w-full">
          <SelectValue />
        </SelectTrigger>
      </Select>
    );
    const classes = screen.getByRole('combobox', { name: 'Severity' }).className.split(' ');
    expect(classes).toContain('w-full');
    expect(classes).not.toContain('w-fit');
  });
});
