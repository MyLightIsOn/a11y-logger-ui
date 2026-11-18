import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.js';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { defaultValue: 'issues' },
  argTypes: { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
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
