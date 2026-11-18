import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card.js';

function Example() {
  return (
    <Card data-testid="card">
      <CardHeader>
        <CardTitle>Northgate</CardTitle>
        <CardDescription>WCAG 2.2 AA</CardDescription>
        <CardAction>Draft</CardAction>
      </CardHeader>
      <CardContent>12 issues</CardContent>
      <CardFooter>Updated today</CardFooter>
    </Card>
  );
}

describe('Card', () => {
  test('has no axe violations', async () => {
    const { container } = render(<Example />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test.each([
    ['card', 'card'],
    ['card-header', 'card-header'],
    ['card-title', 'card-title'],
    ['card-description', 'card-description'],
    ['card-action', 'card-action'],
    ['card-content', 'card-content'],
    ['card-footer', 'card-footer'],
  ])('renders the %s part with its data-slot', (_name, slot) => {
    const { container } = render(<Example />);
    expect(container.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
  });

  test('renders its children', () => {
    render(<Example />);
    expect(screen.getByText('Northgate')).toBeInTheDocument();
    expect(screen.getByText('12 issues')).toBeInTheDocument();
  });

  test('a className is merged over the defaults', () => {
    render(<Card data-testid="card" className="gap-2" />);
    const classes = screen.getByTestId('card').className.split(' ');
    expect(classes).toContain('gap-2');
    expect(classes).not.toContain('gap-6');
  });

  test('passes other props through', () => {
    render(<Card data-testid="card" aria-label="Project summary" role="group" />);
    expect(screen.getByRole('group', { name: 'Project summary' })).toBeInTheDocument();
  });
});
