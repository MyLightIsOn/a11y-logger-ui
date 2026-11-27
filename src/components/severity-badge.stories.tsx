import type { Meta, StoryObj } from '@storybook/react-vite';

import { SeverityBadge, type SeverityLevel } from './severity-badge.js';

const levels: { level: SeverityLevel; label: string }[] = [
  { level: 'critical', label: 'Critical' },
  { level: 'high', label: 'High' },
  { level: 'medium', label: 'Medium' },
  { level: 'low', label: 'Low' },
];

const meta = {
  title: 'Components/SeverityBadge',
  component: SeverityBadge,
  args: { level: 'critical', label: 'Critical' },
  argTypes: { level: { control: 'select', options: levels.map((l) => l.level) } },
  parameters: {
    docs: {
      description: {
        component: `How serious an issue is: a pill with a coloured, solid shape and the word.

**Use it for**

- Showing an issue's severity in a list, a table or a detail view.
- Four levels only: critical, high, medium, low. If your app uses other names, map them to these (serious is high, moderate is medium, minor is low).

**Avoid it for**

- Anything else that needs a colour. Use Badge or StatusBadge.

**Accessibility**

- Each level has its own shape: a circle, triangle, diamond or square. The word is always shown too. Neither colour nor shape is the only signal.
- The shape is hidden from screen readers, so they read just the word.
- Pass \`label\` already translated. The component has no words of its own.`,
      },
    },
  },
} satisfies Meta<typeof SeverityBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllLevels: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {levels.map((l) => (
        <SeverityBadge key={l.level} {...l} />
      ))}
    </div>
  ),
};
