import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog.js';
import { Button } from './button.js';

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialog,
  parameters: {
    docs: {
      description: {
        component: `Stops the person to confirm something with consequences, usually an action that cannot be undone, such as deleting an issue.

**Use it for**

- A confirmation with two choices: go ahead, or cancel.

**Avoid it for**

- Forms or anything with fields. Use Dialog.
- Messages that need no decision. Use inline text.

**Accessibility**

- It needs a title and a description. A screen reader reads both when it opens.
- Focus starts on Cancel, the safe choice, and returns to the trigger when the dialog closes. Escape cancels. Clicking outside does not close it.
- The action is destructive by default. For a confirmation that is not destructive, pass \`variant="default"\` to AlertDialogAction.
- Name the action after what it does, "Delete issue", not "OK".`,
      },
    },
  },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Interrupts the user to confirm an action that cannot be undone. Focus moves into the dialog
 * and returns to the trigger on close. Always include a title and a description: they are what
 * a screen reader announces. `AlertDialogAction` is destructive by default.
 */
export const Default: Story = {
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete issue</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this issue?</AlertDialogTitle>
          <AlertDialogDescription>
            The issue and its screenshots will be removed. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete issue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** `size="sm"` is a narrow dialog with its two buttons side by side. */
export const Small: Story = {
  render: (args) => (
    <AlertDialog {...args}>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Disconnect</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Disconnect?</AlertDialogTitle>
          <AlertDialogDescription>You will need to sign in again.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="default">Disconnect</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/** Shown open, for checking the layout and running accessibility checks on the dialog itself. */
export const Open: Story = {
  ...Default,
  args: { defaultOpen: true },
};
