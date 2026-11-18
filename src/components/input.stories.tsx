import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from './input.js';
import { Label } from './label.js';

const meta = {
  title: 'Components/Input',
  component: Input,
  args: { placeholder: 'Homepage audit', 'aria-label': 'Assessment name' },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'url', 'number', 'search', 'password'] },
    disabled: { control: 'boolean' },
  },
  decorators: [(Story) => <div className="max-w-sm">{Story()}</div>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

const field = 'grid gap-2';

/** An input with no visible label needs an `aria-label`. Prefer a visible `Label`. */
export const Playground: Story = {};

/** Pair every input with a `Label` whose `htmlFor` matches the input's `id`. */
export const WithLabel: Story = {
  args: { 'aria-label': undefined },
  render: (args) => (
    <div className={field}>
      <Label htmlFor="assessment-name">Assessment name</Label>
      <Input {...args} id="assessment-name" />
    </div>
  ),
};

/**
 * Set `aria-invalid` for an error and point `aria-describedby` at the message, so the error is
 * announced and not shown by the red border alone.
 */
export const Invalid: Story = {
  args: { 'aria-label': undefined },
  render: (args) => (
    <div className={field}>
      <Label htmlFor="page-url">Page URL</Label>
      <Input
        {...args}
        id="page-url"
        type="url"
        defaultValue="example"
        aria-invalid
        aria-describedby="page-url-error"
      />
      <p id="page-url-error" className="text-destructive text-sm">
        Enter a full URL, such as https://example.com.
      </p>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Homepage audit' },
};
