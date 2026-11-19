import type { Meta, StoryObj } from '@storybook/react-vite';

import { Label } from './label.js';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select.js';

const meta = {
  title: 'Components/Select',
  component: Select,
  parameters: {
    docs: {
      description: {
        component: `Pick one option from a list.

**Use it for**

- Five or more options, or a list that changes.
- Narrow spaces. With \`className="w-full"\` on the trigger and \`position="popper"\` on the content, it fills its container and opens below it. See FullWidthBelowTrigger.

**Avoid it for**

- Two to four options that fit on screen. Radio buttons show every choice at once.
- Commands or navigation. A select sets a value. Use a menu for commands.

**Accessibility**

- The trigger is a combobox. Name it with a Label (\`htmlFor\` matching the trigger's \`id\`) or an \`aria-label\`.
- Enter or Space opens it, the arrow keys move, typing jumps to a matching option, and Escape closes it.
- An option's value cannot be an empty string. Use the placeholder for the empty state.
- Mark an error with \`aria-invalid\` on the trigger and describe it with \`aria-describedby\`.`,
      },
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

const severities = ['Critical', 'High', 'Medium', 'Low'];

function SeverityItems() {
  return severities.map((severity) => (
    <SelectItem key={severity} value={severity.toLowerCase()}>
      {severity}
    </SelectItem>
  ));
}

/** The trigger is as wide as its content, and the list opens over the trigger. */
export const Default: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="severity">Severity</Label>
      <Select {...args}>
        <SelectTrigger id="severity">
          <SelectValue placeholder="Choose a severity" />
        </SelectTrigger>
        <SelectContent>
          <SeverityItems />
        </SelectContent>
      </Select>
    </div>
  ),
};

/**
 * For narrow layouts such as the extension's side panel: `className="w-full"` on the trigger
 * fills the container, and `position="popper"` on the content opens the list below the trigger
 * at the trigger's width.
 */
export const FullWidthBelowTrigger: Story = {
  render: (args) => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="severity-narrow">Severity</Label>
      <Select {...args}>
        <SelectTrigger id="severity-narrow" className="w-full">
          <SelectValue placeholder="Choose a severity" />
        </SelectTrigger>
        <SelectContent position="popper">
          <SeverityItems />
        </SelectContent>
      </Select>
    </div>
  ),
};

export const Small: Story = {
  render: (args) => (
    <Select {...args} defaultValue="high">
      <SelectTrigger size="sm" aria-label="Severity">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SeverityItems />
      </SelectContent>
    </Select>
  ),
};

/** Group long lists under a `SelectLabel`, with a `SelectSeparator` between groups. */
export const Grouped: Story = {
  render: (args) => (
    <Select {...args}>
      <SelectTrigger aria-label="Success criterion">
        <SelectValue placeholder="Choose a criterion" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Perceivable</SelectLabel>
          <SelectItem value="1.1.1">1.1.1 Non-text Content</SelectItem>
          <SelectItem value="1.4.3">1.4.3 Contrast (Minimum)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Operable</SelectLabel>
          <SelectItem value="2.1.1">2.1.1 Keyboard</SelectItem>
          <SelectItem value="2.4.7">2.4.7 Focus Visible</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <Select {...args} defaultValue="high" disabled>
      <SelectTrigger aria-label="Severity">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SeverityItems />
      </SelectContent>
    </Select>
  ),
};

/** `aria-invalid` on the trigger marks an error; describe it with `aria-describedby`. */
export const Invalid: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="severity-invalid">Severity</Label>
      <Select {...args}>
        <SelectTrigger id="severity-invalid" aria-invalid aria-describedby="severity-error">
          <SelectValue placeholder="Choose a severity" />
        </SelectTrigger>
        <SelectContent>
          <SeverityItems />
        </SelectContent>
      </Select>
      <p id="severity-error" className="text-destructive text-sm">
        Choose a severity.
      </p>
    </div>
  ),
};
