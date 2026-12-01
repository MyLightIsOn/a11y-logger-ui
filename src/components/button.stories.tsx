import type { Meta, StoryObj } from '@storybook/react-vite';

import { ExternalLinkIcon, PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react';

import { Button } from './button.js';

const variants = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'success',
  'destructive',
  'ai',
  'ai-outline',
  'link',
] as const;

const textSizes = ['xs', 'sm', 'default', 'lg'] as const;
const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const;

function SparklesIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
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
- Secondary (a light grey fill with an edge) and outline (transparent, with an edge) for the actions next to it, and ghost for quiet toolbar actions.
- Destructive when the action cannot be undone, success when it creates something, ai when it generates content with AI, and cancel to back out of a form or dialog.
- ai-outline for an AI action that should sit quietly beside other buttons, such as drafting one row. Use ai for the main AI action in a view.

**Avoid it for**

- Navigation. Use \`asChild\` with an \`a\` or your router's link.
- Two default buttons side by side. If both look equally important, neither is.

**Accessibility**

- The text is the accessible name. An icon-only button must have an \`aria-label\`. The \`icon\` prop's icon is decoration and is hidden from screen readers.
- A disabled button cannot take focus, so keyboard users skip it. If people need to find out why it is disabled, leave it enabled and explain, or use \`aria-disabled\` and ignore the click yourself. A button with \`aria-disabled\` is dimmed like a disabled one and takes no pointer events, but keeps keyboard focus.
- While \`loading\`, the button is marked \`aria-busy\`, ignores presses and keeps keyboard focus. Most screen readers do not announce \`aria-busy\`, so say what is happening in a live region too. The spinner stands still for people who prefer reduced motion.
- On hover the fill gives way to a dashed border and underlined text, so the change does not depend on colour. ai-outline keeps its tint on hover and gains the dashed border and underline. Focus draws the dashed outline described on the Focus page.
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

/**
 * The `icon` prop puts a decorative icon before the text. It is hidden from screen readers, so the text stays the
 * button's name. It works with every variant, and with `asChild`, where the icon goes inside the link. It is before
 * the text by default; `iconPosition="end"` puts it after, which suits a button that leaves the page or opens a menu.
 * The sides follow the text direction, so in a right-to-left language the start is on the right.
 */
export const WithIcon: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} icon={PlusIcon}>
        New project
      </Button>
      <Button {...args} variant="outline" icon={PencilIcon}>
        Edit
      </Button>
      <Button {...args} variant="destructive" icon={Trash2Icon}>
        Delete
      </Button>
      <Button asChild variant="secondary" icon={ExternalLinkIcon} iconPosition="end">
        <a href="https://example.com">Open the docs</a>
      </Button>
    </div>
  ),
};

/**
 * `ai-outline` is the quiet AI action: a tinted fill with the AI border and text. Put a filled sparkles icon in front of
 * the label so it reads with the AI draft tag. The icon is decoration, so it is hidden from screen readers.
 */
export const AiOutline: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} variant="ai-outline">
        <SparklesIcon />
        Draft with AI
      </Button>
      <Button {...args} variant="ai">
        <SparklesIcon />
        Draft with AI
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

/**
 * `aria-disabled` looks disabled but the button keeps keyboard focus, so a person can still reach it and be told why.
 * Ignore the click yourself while it is set.
 */
export const AriaDisabled: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} aria-disabled="true">
        Saving…
      </Button>
      <Button {...args} variant="outline" aria-disabled="true">
        Saving…
      </Button>
    </div>
  ),
};

/**
 * `loading` swaps the icon for a spinner (or adds one before the text) while the action runs. The text stays, so the
 * button does not change size, and a press does nothing. The button keeps keyboard focus. Say what is happening in a
 * live region as well, since `aria-busy` is not announced by most screen readers.
 */
export const Loading: Story = {
  render: (args) => (
    <div className={row}>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant} loading>
          {variant}
        </Button>
      ))}
      <Button {...args} icon={PlusIcon} loading>
        With icon
      </Button>
      <Button {...args} variant="ai-outline" icon={PlusIcon} iconPosition="end" loading>
        Icon at the end
      </Button>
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
