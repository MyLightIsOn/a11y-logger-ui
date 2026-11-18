import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { Badge } from './badge.js';

describe('Badge', () => {
  test('has no axe violations', async () => {
    const { container } = render(<Badge>Critical</Badge>);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('renders a span with the default variant', () => {
    render(<Badge>Critical</Badge>);
    const badge = screen.getByText('Critical');
    expect(badge.tagName).toBe('SPAN');
    expect(badge).toHaveAttribute('data-slot', 'badge');
    expect(badge).toHaveAttribute('data-variant', 'default');
    expect(badge.className).toContain('bg-primary');
  });

  test.each(['secondary', 'destructive', 'outline', 'ghost', 'link'] as const)(
    'the %s variant is reported on the element',
    (variant) => {
      render(<Badge variant={variant}>Label</Badge>);
      expect(screen.getByText('Label')).toHaveAttribute('data-variant', variant);
    }
  );

  test('the destructive variant uses the destructive-foreground token, not a fixed white', () => {
    render(<Badge variant="destructive">Critical</Badge>);
    const classes = screen.getByText('Critical').className.split(' ');
    expect(classes).toContain('text-destructive-foreground');
    expect(classes).not.toContain('text-white');
    expect(classes).not.toContain('dark:bg-destructive/60');
  });

  test('asChild renders the child, so a badge can be a link', () => {
    render(
      <Badge asChild>
        <a href="/criteria/1.4.3">1.4.3</a>
      </Badge>
    );
    const link = screen.getByRole('link', { name: '1.4.3' });
    expect(link).toHaveAttribute('data-slot', 'badge');
  });

  test('the focus ring is drawn at full opacity', () => {
    render(<Badge>Label</Badge>);
    const classes = screen.getByText('Label').className.split(' ');
    expect(classes).toContain('focus-visible:ring-ring');
    expect(classes).not.toContain('focus-visible:ring-ring/50');
  });
});
