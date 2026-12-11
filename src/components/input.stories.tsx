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
  parameters: {
    docs: {
      description: {
        component: `A single line of text: a name, an email, a URL, a search term. Pick the \`type\` that matches (\`email\`, \`url\`, \`number\`, \`search\`, \`password\`) so phones show the right keyboard.

**Use it for**

- Short free text.

**Avoid it for**

- Several lines of text. Use Textarea.
- Choosing from a known list. Use Select.
- Describing the field with a placeholder alone. A placeholder disappears as soon as someone types.

**Accessibility**

- Give every input a visible Label, joined with \`htmlFor\` and \`id\`. With no visible label, set \`aria-label\`.
- Mark an error with \`aria-invalid\` and point \`aria-describedby\` at a message that says what is wrong and how to fix it. The red border on its own is not enough.
- The text is 16px on narrow screens so iOS does not zoom in when the field gets focus.
- How visible the border is depends on the \`--control\` token. The Colour page shows its contrast.`,
      },
    },
  },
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
