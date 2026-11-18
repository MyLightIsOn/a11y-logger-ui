import type { Meta, StoryObj } from '@storybook/react-vite';

import { Label } from './label.js';
import { Switch } from './switch.js';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  argTypes: { size: { control: 'inline-radio', options: ['default', 'sm'] } },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A switch applies its change immediately. Use a checkbox for a choice that waits for Save. */
export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Switch {...args} id="notifications" />
      <Label htmlFor="notifications">Email me about new issues</Label>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Switch {...args} size="default" aria-label="Default size" defaultChecked />
      <Switch {...args} size="sm" aria-label="Small size" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Switch {...args} disabled aria-label="Off and disabled" />
      <Switch {...args} disabled defaultChecked aria-label="On and disabled" />
    </div>
  ),
};
