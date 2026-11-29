import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import { axe } from 'vitest-axe';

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

function Example(
  props: { showCloseButton?: boolean; footerClose?: boolean; closeLabel?: string } = {}
) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Rename</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={props.showCloseButton} closeLabel={props.closeLabel}>
        <DialogHeader>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>Shown to your whole team.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton={props.footerClose} closeLabel={props.closeLabel}>
          <DialogClose asChild>
            <Button variant="cancel">Cancel</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const open = () => userEvent.click(screen.getByRole('button', { name: 'Rename' }));

describe('Dialog', () => {
  test('is closed until the trigger is used', () => {
    render(<Example />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens as a dialog named by its title and described by its description', async () => {
    render(<Example />);
    await open();
    const dialog = screen.getByRole('dialog', { name: 'Rename project' });
    expect(dialog).toHaveAccessibleDescription('Shown to your whole team.');
  });

  test('the open dialog has no axe violations', async () => {
    const { baseElement } = render(<Example />);
    await open();
    expect(await axe(baseElement)).toHaveNoViolations();
  });

  test('Escape closes it and focus returns to the trigger', async () => {
    render(<Example />);
    await open();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Rename' })).toHaveFocus();
  });

  test('the corner button closes it and has an accessible name', async () => {
    render(<Example />);
    await open();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('closeLabel renames the corner button and the footer Close button', async () => {
    render(<Example closeLabel="Fermer" footerClose />);
    await open();
    expect(screen.getAllByRole('button', { name: 'Fermer' })).toHaveLength(2);
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  test('showCloseButton={false} removes the corner button', async () => {
    render(<Example showCloseButton={false} />);
    await open();
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  test('a DialogClose button closes it', async () => {
    render(<Example />);
    await open();
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('the footer Close button has a decorative icon', async () => {
    render(<Example showCloseButton={false} footerClose />);
    await open();
    const close = screen.getByRole('button', { name: 'Close' });
    expect(close.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(close.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  test('the footer can add its own Close button', async () => {
    render(<Example showCloseButton={false} footerClose />);
    await open();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
