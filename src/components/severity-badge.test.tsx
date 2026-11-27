import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { SeverityBadge, type SeverityLevel } from './severity-badge.js';

const levels: SeverityLevel[] = ['critical', 'high', 'medium', 'low'];
const shapeOf = (el: HTMLElement) => el.querySelector('svg')!.firstElementChild!.tagName;

describe('SeverityBadge', () => {
  test('has no axe violations for any level', async () => {
    const { container } = render(
      <>
        {levels.map((level) => (
          <SeverityBadge key={level} level={level} label={level} />
        ))}
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('shows the label it is given, so it can be translated', () => {
    render(<SeverityBadge level="critical" label="Kritisch" />);
    expect(screen.getByText('Kritisch')).toBeInTheDocument();
  });

  test('every level has its own shape: circle, triangle, diamond, square', () => {
    const { container } = render(
      <>
        {levels.map((level) => (
          <SeverityBadge key={level} level={level} label={level} />
        ))}
      </>
    );
    const badges = [...container.querySelectorAll<HTMLElement>('[data-slot="severity-badge"]')];
    expect(badges.map(shapeOf)).toEqual(['circle', 'polygon', 'polygon', 'rect']);
    const polygons = badges
      .filter((b) => shapeOf(b) === 'polygon')
      .map((b) => b.querySelector('polygon')!.getAttribute('points'));
    expect(new Set(polygons).size).toBe(2);
  });

  test('the shape is hidden from screen readers', () => {
    const { container } = render(<SeverityBadge level="low" label="Low" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});
