import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './button.js';

const variants = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'cancel',
  'success',
  'destructive',
  'ai',
  'link',
] as const;

const textSizes = ['xs', 'sm', 'default', 'lg'] as const;
const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const;

function PlusIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Save changes' },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: [...textSizes, ...iconSizes] },
    disabled: { control: 'boolean' },
    asChild: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component: `A button starts an action: save a form, open a dialog, run a scan. If it takes the person to another page, it is a link, so render a link with the button's look using \`asChild\`.

**Use it for**

- One main action per view, in the default variant.
- Secondary and outline for the actions next to it, and ghost for quiet toolbar actions.
- Destructive when the action cannot be undone, success when it creates something, ai when it generates content with AI, and cancel to back out of a form or dialog.

**Avoid it for**

- Navigation. Use \`asChild\` with an \`a\` or your router's link.
- Two default buttons side by side. If both look equally important, neither is.

**Accessibility**

- The text is the accessible name. An icon-only button must have an \`aria-label\`.
- A disabled button cannot take focus, so keyboard users skip it. If people need to find out why it is disabled, leave it enabled and explain, or use \`aria-disabled\` and ignore the click yourself.
- On hover the fill gives way to a dashed border and underlined text, so the change does not depend on colour. Focus draws the dashed outline described on the Focus page.
- The default and lg sizes are both 40px tall, and lg is wider. The xs size is 24px tall, the smallest a touch target should be.`,
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = 'flex flex-wrap items-center gap-4';

/** Use the controls to try each variant and size. */
export const Playground: Story = {};

/**
 * On hover every variant except `link` swaps its fill for a dashed border and underlined text,
 * so the change does not rely on colour alone.
 */
export const Variants: Story = {
  render: (args) => (
    <div className={row}>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className={row}>
      {textSizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};

/** An icon inside a button is decorative: hide it with `aria-hidden` and keep the text label. */
export const WithIcon: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args}>
        <PlusIcon />
        New project
      </Button>
      <Button {...args} variant="outline">
        <PlusIcon />
        New project
      </Button>
    </div>
  ),
};

/** An icon-only button has no visible text, so it must be given an `aria-label`. */
export const IconOnly: Story = {
  render: (args) => (
    <div className={row}>
      {iconSizes.map((size) => (
        <Button key={size} {...args} size={size} aria-label={`Add (${size})`}>
          <PlusIcon />
        </Button>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div className={row}>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

/** `asChild` gives a link the button's appearance while keeping it a real link. */
export const AsLink: Story = {
  render: (args) => (
    <Button {...args} asChild>
      <a href="https://example.com">Open the docs</a>
    </Button>
  ),
};
