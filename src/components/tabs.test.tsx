import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.js';

function Example(props: { variant?: 'default' | 'line' | 'segmented' } = {}) {
  return (
    <Tabs defaultValue="issues">
      <TabsList aria-label="Sections" variant={props.variant}>
        <TabsTrigger value="issues">Issues</TabsTrigger>
        <TabsTrigger value="pages">Pages</TabsTrigger>
        <TabsTrigger value="report" disabled>
          Report
        </TabsTrigger>
      </TabsList>
      <TabsContent value="issues">12 issues</TabsContent>
      <TabsContent value="pages">14 pages</TabsContent>
      <TabsContent value="report">No report</TabsContent>
    </Tabs>
  );
}

describe('Tabs', () => {
  test('has no axe violations', async () => {
    const { container } = render(<Example />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('exposes a tablist of tabs with the first selected and its panel shown', () => {
    render(<Example />);
    expect(screen.getByRole('tablist', { name: 'Sections' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Issues' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Pages' })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('12 issues');
  });

  test('the panel is named by its tab', () => {
    render(<Example />);
    expect(screen.getByRole('tabpanel', { name: 'Issues' })).toBeInTheDocument();
  });

  test('clicking a tab selects it and shows its panel', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('tab', { name: 'Pages' }));
    expect(screen.getByRole('tab', { name: 'Pages' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('14 pages');
  });

  test('arrow keys move between tabs and skip a disabled one', async () => {
    render(<Example />);
    await userEvent.tab();
    expect(screen.getByRole('tab', { name: 'Issues' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Pages' })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('14 pages');
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Issues' })).toHaveFocus();
  });

  test('a disabled tab cannot be selected', async () => {
    render(<Example />);
    const report = screen.getByRole('tab', { name: 'Report' });
    expect(report).toBeDisabled();
    await userEvent.click(report);
    expect(screen.getByRole('tab', { name: 'Issues' })).toHaveAttribute('aria-selected', 'true');
  });

  test.each(['default', 'line', 'segmented'] as const)('the %s variant is reported', (variant) => {
    render(<Example variant={variant} />);
    expect(screen.getByRole('tablist')).toHaveAttribute('data-variant', variant);
  });

  test('the focus ring is drawn at full opacity', () => {
    render(<Example />);
    const classes = screen.getByRole('tab', { name: 'Issues' }).className.split(' ');
    expect(classes).toContain('focus-visible:ring-ring');
    expect(classes).not.toContain('focus-visible:ring-ring/50');
  });
});
