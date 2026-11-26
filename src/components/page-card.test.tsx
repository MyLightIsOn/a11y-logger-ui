import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { PageCard } from './page-card.js';

describe('PageCard', () => {
  test('has no axe violations', async () => {
    const { container } = render(
      <PageCard title="Filters" description="Narrow the list">
        <p>Body</p>
      </PageCard>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('renders the title as an h2 with its description and children', () => {
    render(
      <PageCard title="Filters" description="Narrow the list">
        <p>Body</p>
      </PageCard>
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Filters' })).toBeInTheDocument();
    expect(screen.getByText('Narrow the list')).toBeInTheDocument();
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  test('renders no header without a title', () => {
    render(
      <PageCard description="ignored">
        <p>Body</p>
      </PageCard>
    );
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.queryByText('ignored')).not.toBeInTheDocument();
  });

  test('flush removes the side padding, and extra props reach the card', () => {
    render(
      <PageCard flush aria-label="Issues" role="region" data-testid="card">
        <p>Body</p>
      </PageCard>
    );
    expect(screen.getByTestId('card')).toHaveClass('py-0');
    expect(screen.getByRole('region', { name: 'Issues' })).toBeInTheDocument();
  });
});
