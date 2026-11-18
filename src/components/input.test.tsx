import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { Input } from './input.js';
import { Label } from './label.js';

describe('Input and Label', () => {
  test('a labelled input has no axe violations', async () => {
    const { container } = render(
      <>
        <Label htmlFor="name">Name</Label>
        <Input id="name" />
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('the label names the input and clicking it focuses the input', async () => {
    const { getByLabelText, getByText } = render(
      <>
        <Label htmlFor="name">Name</Label>
        <Input id="name" />
      </>
    );
    const input = getByLabelText('Name');
    await userEvent.click(getByText('Name'));
    expect(input).toHaveFocus();
  });

  test('passes the type through and accepts typing', async () => {
    const { getByLabelText } = render(<Input type="email" aria-label="Email" />);
    const input = getByLabelText('Email');
    await userEvent.type(input, 'a@b.co');
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveValue('a@b.co');
  });

  test('an invalid input is marked for assistive technology and styled', () => {
    const { getByLabelText } = render(<Input aria-label="URL" aria-invalid />);
    const input = getByLabelText('URL');
    expect(input).toBeInvalid();
    expect(input.className).toContain('aria-invalid:border-destructive');
  });

  test('a disabled input is exposed as disabled', () => {
    const { getByLabelText } = render(<Input aria-label="Name" disabled />);
    expect(getByLabelText('Name')).toBeDisabled();
  });

  test('a className is merged over the defaults', () => {
    const { getByLabelText } = render(<Input aria-label="Name" className="h-12" />);
    const classes = getByLabelText('Name').className.split(' ');
    expect(classes).toContain('h-12');
    expect(classes).not.toContain('h-9');
  });
});
