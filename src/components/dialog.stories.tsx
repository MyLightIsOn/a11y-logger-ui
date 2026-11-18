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
