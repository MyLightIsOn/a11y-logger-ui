import type { Meta, StoryObj } from '@storybook/react-vite';

import { PageCard } from './page-card.js';

const meta = {
  title: 'Components/PageCard',
  component: PageCard,
  parameters: {
    docs: {
      description: {
        component: `The container page content sits in. A white, lightly bordered card with the standard padding, on the grey page background.

**Use it for**

- Each block of a page: the filters, the table, a form, a summary.
- Stacking blocks with a \`mb-4\` gap between them. The page title stays on the grey, outside the cards.

**Avoid it for**

- Putting a card inside a card.
- A single fact with actions. Use Card for that, so the parts are yours to arrange.

**Accessibility**

- The optional title is a real \`h2\`, so it sits below the page's \`h1\`. Do not use it for the page title.
- To make the card a landmark, pass \`role="region"\` and an \`aria-label\`.`,
      },
    },
  },
} satisfies Meta<typeof PageCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {
  render: (args) => (
    <PageCard {...args}>
      <p>Content goes straight in the card.</p>
    </PageCard>
  ),
};

export const WithTitle: Story = {
  render: (args) => (
    <PageCard {...args} title="Filters" description="Narrow the list by any of these.">
      <p>Content goes here.</p>
    </PageCard>
  ),
};

/** `flush` drops the side padding so a table can run edge to edge. */
export const Flush: Story = {
  render: (args) => (
    <PageCard {...args} flush>
      <p className="px-6 py-4">Edge to edge.</p>
    </PageCard>
  ),
};

export const Stacked: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <PageCard title="Filters">
        <p>First block.</p>
      </PageCard>
      <PageCard title="Results">
        <p>Second block.</p>
      </PageCard>
    </div>
  ),
};
