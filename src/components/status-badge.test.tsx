import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { StatusBadge, type StatusTone } from './status-badge.js';

const tones: StatusTone[] = ['blue', 'green', 'amber', 'teal', 'red', 'gray'];

describe('StatusBadge', () => {
  test('has no axe violations for any tone', async () => {
    const { container } = render(
      <>
        {tones.map((tone) => (
          <StatusBadge key={tone} tone={tone} label={tone} />
        ))}
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('shows the label it is given, so it can be translated', () => {
    render(<StatusBadge tone="blue" label="Ouvert" />);
    expect(screen.getByText('Ouvert')).toBeInTheDocument();
  });

  test('each tone gets its own colour classes, and extra classes are kept', () => {
    render(<StatusBadge tone="green" label="Fixed" className="extra" />);
    const badge = screen.getByText('Fixed');
    expect(badge).toHaveClass('border-green-500', 'bg-green-100', 'extra');
  });
});
