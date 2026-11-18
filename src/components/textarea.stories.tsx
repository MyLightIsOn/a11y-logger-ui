import type { Meta, StoryObj } from '@storybook/react-vite';

import { Label } from './label.js';
import { Textarea } from './textarea.js';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { placeholder: 'Describe what a keyboard user experiences.' },
  decorators: [(Story) => <div className="max-w-md">{Story()}</div>],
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
