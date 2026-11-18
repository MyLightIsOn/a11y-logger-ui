import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { Label } from './label.js';
import { Textarea } from './textarea.js';

describe('Textarea', () => {
  test('a labelled textarea has no axe violations', async () => {
    const { container } = render(
      <>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" />
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('the label names the textarea and clicking it focuses the textarea', async () => {
    render(
      <>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" />
      </>
    );
    await userEvent.click(screen.getByText('Description'));
    expect(screen.getByRole('textbox', { name: 'Description' })).toHaveFocus();
  });

  test('accepts typing, including new lines', async () => {
    render(<Textarea aria-label="Notes" />);
    const textarea = screen.getByRole('textbox', { name: 'Notes' });
    await userEvent.type(textarea, 'one{Enter}two');
    expect(textarea).toHaveValue('one\ntwo');
  });

  test('an invalid textarea is marked for assistive technology', () => {
    render(<Textarea aria-label="Notes" aria-invalid />);
    expect(screen.getByRole('textbox', { name: 'Notes' })).toBeInvalid();
  });

  test('a disabled textarea is exposed as disabled', () => {
    render(<Textarea aria-label="Notes" disabled />);
    expect(screen.getByRole('textbox', { name: 'Notes' })).toBeDisabled();
  });

  test('the focus ring is drawn at full opacity', () => {
    render(<Textarea aria-label="Notes" />);
    const classes = screen.getByRole('textbox', { name: 'Notes' }).className.split(' ');
    expect(classes).toContain('focus-visible:ring-ring');
    expect(classes).not.toContain('focus-visible:ring-ring/50');
  });
});
