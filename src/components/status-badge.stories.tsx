import type { Meta, StoryObj } from '@storybook/react-vite';

import { StatusBadge, type StatusTone } from './status-badge.js';

const tones: { tone: StatusTone; label: string }[] = [
  { tone: 'blue', label: 'Open' },
  { tone: 'green', label: 'Resolved' },
  { tone: 'amber', label: 'Ready for retest' },
  { tone: 'teal', label: 'Verified' },
  { tone: 'red', label: 'Reopened' },
  { tone: 'gray', label: "Won't fix" },
];

const meta = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  args: { tone: 'blue', label: 'Open' },
  argTypes: { tone: { control: 'select', options: tones.map((t) => t.tone) } },
  parameters: {
    docs: {
      description: {
        component: `Where something stands: a pill with a tinted fill and border, and the word.

**Use it for**

- An issue's, assessment's or report's status in a list or detail view.
- The app picks the tone for each status, for example open is blue and resolved is green. Keep the same tone for the same status everywhere.

**Avoid it for**

- Severity. Use SeverityBadge, which adds a shape.
- Anything people need to act on. Use Button.

**Accessibility**

- The word carries the meaning. The tone only backs it up.
- Pass \`label\` already translated. The component has no words of its own.`,
      },
    },
  },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {tones.map((t) => (
        <StatusBadge key={t.tone} {...t} />
      ))}
    </div>
  ),
};
