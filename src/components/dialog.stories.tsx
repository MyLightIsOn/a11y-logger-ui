import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './button.js';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog.js';
import { Input } from './input.js';
import { Label } from './label.js';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component: `A modal window for a short task: a form, a choice with some detail, a preview.

**Use it for**

- Work that needs the person's full attention and is quick to finish.

**Avoid it for**

- Confirming something that cannot be undone. Use AlertDialog.
- Long or multi-step flows. Use a page.
- Information someone should keep reading while they work. Use the page or a panel.

**Accessibility**

- It needs a title. Add a description when there is context to give.
- Focus moves into the dialog, stays inside until it closes, and returns to the trigger.
- Escape and the close button dismiss it. \`showCloseButton={false}\` removes the corner button, so give the footer a way out.
- The page behind it is not available while it is open.`,
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A dialog holds a task or a form. Focus moves into it and returns to the trigger on close, and
 * Escape or the close button dismisses it. It needs a title; give it a description too. For a
 * yes/no confirmation that cannot be undone, use `AlertDialog` instead.
 */
export const Default: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">Rename project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>The new name is shown to everyone in your team.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="project-name">Name</Label>
          <Input id="project-name" defaultValue="Northgate website" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="cancel">Cancel</Button>
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/** `showCloseButton={false}` removes the corner button when the footer already offers a way out. */
export const WithoutCornerButton: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">Open</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Export complete</DialogTitle>
          <DialogDescription>Your report has been downloaded.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  ),
};

/** Shown open, for checking the layout and running accessibility checks on the dialog itself. */
export const Open: Story = {
  ...Default,
  args: { defaultOpen: true },
};
