import type { Meta, StoryObj } from '@storybook/react-vite';

import { Label } from './label.js';
import { Textarea } from './textarea.js';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { placeholder: 'Describe what a keyboard user experiences.' },
  decorators: [(Story) => <div className="max-w-md">{Story()}</div>],
  parameters: {
    docs: {
      description: {
        component: `Several lines of text: a description, a note, steps to reproduce.

**Use it for**

- Free text that may run past one line.

**Avoid it for**

- Short single-line values. Use Input.
- Rich formatting. That is a different component.

**Accessibility**

- Label it as you would an Input: a visible Label with \`htmlFor\`, or an \`aria-label\`.
- Mark an error with \`aria-invalid\` and describe it with \`aria-describedby\`. If there is a character limit, put it in the description too, so it is read with the field.
- It is at least 64px tall, and the person using it can resize it.`,
      },
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { 'aria-label': 'Description' } };

/** Pair every textarea with a `Label` whose `htmlFor` matches the textarea's `id`. */
export const WithLabel: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="issue-description">Issue description</Label>
      <Textarea {...args} id="issue-description" />
    </div>
  ),
};

/** Set `aria-invalid` and point `aria-describedby` at the message so the error is announced. */
export const Invalid: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="issue-description-invalid">Issue description</Label>
      <Textarea
        {...args}
        id="issue-description-invalid"
        aria-invalid
        aria-describedby="issue-description-error"
      />
      <p id="issue-description-error" className="text-destructive text-sm">
        Describe the issue before saving.
      </p>
    </div>
  ),
};

export const Disabled: Story = {
  args: { 'aria-label': 'Description', disabled: true, defaultValue: 'Saved by another user.' },
};
