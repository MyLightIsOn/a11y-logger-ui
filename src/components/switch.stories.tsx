import type { Meta, StoryObj } from '@storybook/react-vite';

import { Label } from './label.js';
import { Switch } from './switch.js';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  argTypes: { size: { control: 'inline-radio', options: ['default', 'sm'] } },
  parameters: {
    docs: {
      description: {
        component: `An on/off setting that takes effect straight away, such as "Email me about new issues".

**Use it for**

- A setting that applies the moment it is flipped.

**Avoid it for**

- A choice that waits for a Save button. Use a checkbox.
- Picking one of several options. Use radio buttons or a Select.

**Accessibility**

- It is a switch with an on/off state, and it must have a name: a Label with \`htmlFor\`, or an \`aria-label\`.
- Space toggles it.
- The state shows in the position of the thumb as well as in colour.
- It is shorter than 24px at both sizes, so pair it with a Label. Tapping the text toggles it.`,
      },
    },
  },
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
