import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from './checkbox.js';
import { Label } from './label.js';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { 'aria-label': 'Include screenshots' },
  argTypes: { disabled: { control: 'boolean' } },
  parameters: {
    docs: {
      description: {
        component: `A choice that is on or off, or several choices from a list.

**Use it for**

- Picking any number of options.
- A yes or no that takes effect when the form is sent.

**Avoid it for**

- A setting that takes effect at once. Use Switch.
- Picking exactly one option. Use Select.

**Accessibility**

- Give every checkbox a visible Label, joined with \`htmlFor\` and \`id\`. The label also makes the target bigger than the 20px box.
- Use \`checked="indeterminate"\` for a "select all" box when only some items are selected.`,
      },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      {[
        { id: 'unchecked', label: 'Unchecked' },
        { id: 'checked', label: 'Checked', defaultChecked: true },
        { id: 'mixed', label: 'Some selected', checked: 'indeterminate' as const },
        { id: 'invalid', label: 'Invalid', 'aria-invalid': true },
        { id: 'disabled', label: 'Disabled', disabled: true },
      ].map(({ label, ...props }) => (
        <div key={props.id} className="flex items-center gap-3">
          <Checkbox {...props} />
          <Label htmlFor={props.id}>{label}</Label>
        </div>
      ))}
    </div>
  ),
};
