import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.js';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { defaultValue: 'issues' },
  argTypes: { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
  parameters: {
    docs: {
      description: {
        component: `Switches between views of the same content on one page: Issues, Pages, Report.

**Use it for**

- Two to six sections the person might jump between.
- The default look for a contained control, \`line\` for a lighter underline, and \`segmented\` for a joined button group.

**Avoid it for**

- Moving between pages. Use links.
- Steps that must be done in order. Use a page for each step.
- Nesting one set of tabs inside another.

**Accessibility**

- Name the list with \`aria-label\` on TabsList.
- The left and right arrow keys move between tabs and the panel changes with the tab. In a vertical set, use up and down.
- Each panel is named by its tab, so keep tab labels short and specific.
- The arrow keys skip a disabled tab.`,
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

function Panels() {
  return (
    <>
      <TabsContent value="issues">12 issues are open.</TabsContent>
      <TabsContent value="pages">14 pages are in scope.</TabsContent>
      <TabsContent value="report">The report has not been generated.</TabsContent>
    </>
  );
}

function Triggers() {
  return (
    <>
      <TabsTrigger value="issues">Issues</TabsTrigger>
      <TabsTrigger value="pages">Pages</TabsTrigger>
      <TabsTrigger value="report">Report</TabsTrigger>
    </>
  );
}

/** Arrow keys move between tabs and the active tab's panel is shown. */
export const Default: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Assessment sections">
        <Triggers />
      </TabsList>
      <Panels />
    </Tabs>
  ),
};

/** `line` underlines the active tab instead of filling it. */
export const Line: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="line" aria-label="Assessment sections">
        <Triggers />
      </TabsList>
      <Panels />
    </Tabs>
  ),
};

/** `segmented` is a joined button group where the active tab is filled with the primary colour. */
export const Segmented: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="segmented" aria-label="Assessment sections">
        <Triggers />
      </TabsList>
      <Panels />
    </Tabs>
  ),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="line" aria-label="Assessment sections">
        <Triggers />
      </TabsList>
      <Panels />
    </Tabs>
  ),
};
