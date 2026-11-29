import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { Trash2Icon, XIcon } from 'lucide-react';
import { axe } from 'vitest-axe';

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

function DeleteDialog({ onConfirm }: { onConfirm?: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Delete issue</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this issue?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function IconDialog({ position }: { position?: 'start' | 'end' } = {}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Delete issue</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this issue?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel icon={XIcon}>Cancel</AlertDialogCancel>
          <AlertDialogAction icon={Trash2Icon} iconPosition={position}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

describe('AlertDialog buttons with an icon', () => {
  test('Cancel and Action show a decorative icon before their text, and keep their names', async () => {
    render(<IconDialog />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    for (const name of ['Cancel', 'Delete']) {
      const button = screen.getByRole('button', { name });
      expect(button.firstElementChild?.tagName.toLowerCase()).toBe('svg');
      expect(button.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    }
  });
});

describe('AlertDialogCancel', () => {
  test('is an outline button by default', async () => {
    render(<DeleteDialog />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveAttribute(
      'data-variant',
      'outline'
    );
  });
});

describe('AlertDialog button icon position', () => {
  test('an end icon comes after the text', async () => {
    render(<IconDialog position="end" />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    expect(
      screen.getByRole('button', { name: 'Delete' }).lastElementChild?.tagName.toLowerCase()
    ).toBe('svg');
    expect(
      screen.getByRole('button', { name: 'Cancel' }).firstElementChild?.tagName.toLowerCase()
    ).toBe('svg');
  });
});

describe('AlertDialog', () => {
  test('is closed until the trigger is used', () => {
    render(<DeleteDialog />);
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  test('opens as an alertdialog named by its title and described by its description', async () => {
    render(<DeleteDialog />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    const dialog = screen.getByRole('alertdialog', { name: 'Delete this issue?' });
    expect(dialog).toHaveAccessibleDescription('This cannot be undone.');
  });

  test('the open dialog has no axe violations', async () => {
    const { baseElement } = render(<DeleteDialog />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    expect(await axe(baseElement)).toHaveNoViolations();
  });

  test('focus starts on Cancel, the safe choice', async () => {
    render(<DeleteDialog />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
  });

  test('Cancel closes the dialog without confirming and returns focus to the trigger', async () => {
    const onConfirm = vi.fn();
    render(<DeleteDialog onConfirm={onConfirm} />);
    const trigger = screen.getByRole('button', { name: 'Delete issue' });
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();
    expect(trigger).toHaveFocus();
  });

  test('Escape closes the dialog', async () => {
    render(<DeleteDialog />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  test('the action confirms and closes, and is destructive by default', async () => {
    const onConfirm = vi.fn();
    render(<DeleteDialog onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole('button', { name: 'Delete issue' }));
    const action = screen.getByRole('button', { name: 'Delete' });
    expect(action).toHaveAttribute('data-variant', 'destructive');
    await userEvent.click(action);
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });
});
