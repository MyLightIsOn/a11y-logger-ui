import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './badge.js';

const variants = ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const;

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Critical' },
  argTypes: { variant: { control: 'select', options: variants } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
};

/**
 * A badge is a label, not a control. Do not use colour alone to carry meaning: keep the text, so
 * "Critical" is still readable without seeing the red.
 */
export const Status: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="destructive">
        Critical
      </Badge>
      <Badge {...args} variant="secondary">
        Moderate
      </Badge>
      <Badge {...args} variant="outline">
        Minor
      </Badge>
    </div>
  ),
};

/** `asChild` makes the badge a real link, which gets the hover style. */
export const AsLink: Story = {
  render: (args) => (
    <Badge {...args} asChild variant="outline">
      <a href="https://example.com">WCAG 1.4.3</a>
    </Badge>
  ),
};
