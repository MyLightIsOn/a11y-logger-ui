import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from './input.js';
import { Label } from './label.js';

const meta = {
  title: 'Components/Label',
  component: Label,
  args: { children: 'Project name' },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `htmlFor` ties the label to its control, so clicking the label focuses the control. */
export const Default: Story = {
  render: (args) => (
    <div className="grid max-w-sm gap-2">
      <Label {...args} htmlFor="project-name" />
      <Input id="project-name" />
    </div>
  ),
};

/** Put the control before the label and give it the `peer` class: the label dims when disabled. */
export const DisabledControl: Story = {
  render: (args) => (
    <div className="flex max-w-sm flex-col-reverse gap-2">
      <Input id="project-name-disabled" className="peer" disabled defaultValue="Northgate" />
      <Label {...args} htmlFor="project-name-disabled" />
    </div>
  ),
};
