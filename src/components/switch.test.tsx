import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Label } from './label.js';
import { Switch } from './switch.js';

function Notifications(props: React.ComponentProps<typeof Switch>) {
  return (
    <>
      <Switch id="notifications" {...props} />
      <Label htmlFor="notifications">Email me</Label>
    </>
  );
}

describe('Switch', () => {
  test('a labelled switch has no axe violations', async () => {
    const { container } = render(<Notifications />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('is a switch named by its label and starts off', () => {
    render(<Notifications />);
    const toggle = screen.getByRole('switch', { name: 'Email me' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  test('clicking the switch or its label turns it on and off and reports the change', async () => {
    const onCheckedChange = vi.fn();
    render(<Notifications onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch', { name: 'Email me' });

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await userEvent.click(screen.getByText('Email me'));
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  test('can be operated with the keyboard', async () => {
    render(<Notifications />);
    const toggle = screen.getByRole('switch', { name: 'Email me' });
    await userEvent.tab();
    expect(toggle).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });

  test('a disabled switch ignores clicks', async () => {
    const onCheckedChange = vi.fn();
    render(<Notifications disabled onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch', { name: 'Email me' });
    expect(toggle).toBeDisabled();
    await userEvent.click(toggle);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  test('the small size is reported on the element', () => {
    render(<Switch size="sm" aria-label="Compact" />);
    expect(screen.getByRole('switch', { name: 'Compact' })).toHaveAttribute('data-size', 'sm');
  });

  test('the focus ring is drawn at full opacity', () => {
    render(<Switch aria-label="Compact" />);
    const classes = screen.getByRole('switch', { name: 'Compact' }).className.split(' ');
    expect(classes).toContain('focus-visible:ring-ring');
    expect(classes).not.toContain('focus-visible:ring-ring/50');
  });
});
