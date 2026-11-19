import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from './input.js';
import { Label } from './label.js';

const meta = {
  title: 'Components/Label',
  component: Label,
  args: { children: 'Project name' },
  parameters: {
    docs: {
      description: {
        component: `Names a form control. Clicking the label focuses or toggles its control.

**Use it for**

- Every Input, Textarea, Select and Switch. Join them with \`htmlFor\` on the label and \`id\` on the control.

**Avoid it for**

- Headings, or captions that do not belong to a control.

**Accessibility**

- Say what the field is, not what to do with it: "Project name", not "Enter a name here".
- For a required field, say so in the text, for example "Project name (required)". An asterisk or a colour on its own is not announced.
- To dim the label when its control is disabled, put the control before the label in the markup and give it the \`peer\` class, as in the DisabledControl example.`,
      },
    },
  },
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
