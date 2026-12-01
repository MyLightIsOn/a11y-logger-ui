import { fireEvent, render, screen } from '@testing-library/react';
import { PlusIcon } from 'lucide-react';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Button } from './button.js';

function getButtonClasses(element: HTMLElement): string {
  return element.className;
}

describe('Button hover inverse colors', () => {
  test('default variant has transparent background on hover', () => {
    const { getByRole } = render(<Button>Click me</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:bg-transparent');
    expect(classes).toContain('hover:text-primary');
  });

  test('destructive variant has transparent background on hover in light mode', () => {
    const { getByRole } = render(<Button variant="destructive">Delete</Button>);
    const classes = getButtonClasses(getByRole('button'));
    const classList = classes.split(' ');
    expect(classes).toContain('hover:bg-transparent');
    expect(classList).not.toContain('hover:bg-white');
    expect(classes).toContain('hover:text-destructive');
  });

  test('outline variant is transparent, and stays transparent on hover', () => {
    const { getByRole } = render(<Button variant="outline">Outline</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('bg-transparent');
    expect(classes).not.toMatch(/hover:bg-(?!transparent)/);
    expect(classes).toContain('hover:text-foreground');
  });

  test('secondary variant has transparent background on hover', () => {
    const { getByRole } = render(<Button variant="secondary">Secondary</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:bg-transparent');
    expect(classes).toContain('hover:text-secondary-foreground');
  });

  test('default variant uses primary border color on hover', () => {
    const { getByRole } = render(<Button>Click me</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border-primary');
    expect(classes).not.toContain('hover:border-foreground');
  });

  test('outline variant border color does not change on hover', () => {
    const { getByRole } = render(<Button variant="outline">Outline</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).not.toContain('hover:border-foreground');
    expect(classes).not.toContain('hover:border-primary');
  });
});

describe('Success button variant', () => {
  test('success variant renders with success background and success-foreground text', () => {
    const { getByRole } = render(<Button variant="success">New Project</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('bg-success');
    expect(classes).toContain('text-success-foreground');
  });

  test('success variant has transparent background and success text on hover', () => {
    const { getByRole } = render(<Button variant="success">New Project</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:bg-transparent');
    expect(classes).toContain('hover:text-success');
  });

  test('success variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button variant="success">New Project</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border-dashed');
  });

  test('success variant gets transparent background on hover', () => {
    const { getByRole } = render(<Button variant="success">New Project</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:bg-transparent');
    expect(classes).not.toContain('hover:bg-white');
  });
});

describe('Button hover dashed border', () => {
  test('default variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button>Click me</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border');
    expect(classes).toContain('hover:border-dashed');
  });

  test('destructive variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button variant="destructive">Delete</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border');
    expect(classes).toContain('hover:border-dashed');
  });

  test('secondary variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button variant="secondary">Secondary</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border');
    expect(classes).toContain('hover:border-dashed');
  });

  test('ghost variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button variant="ghost">Ghost</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border');
    expect(classes).toContain('hover:border-dashed');
  });

  test('outline variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button variant="outline">Outline</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border-dashed');
  });
});

describe('Cancel button variant', () => {
  test('cancel variant renders without error', () => {
    const { getByRole } = render(<Button variant="cancel">Cancel</Button>);
    expect(getByRole('button')).toBeInTheDocument();
  });

  test('cancel variant has no background color change on hover', () => {
    const { getByRole } = render(<Button variant="cancel">Cancel</Button>);
    const classList = getButtonClasses(getByRole('button')).split(' ');
    expect(classList).not.toContain('hover:bg-primary-foreground');
    expect(classList).not.toContain('hover:bg-white');
    expect(classList).not.toContain('hover:bg-accent');
  });

  test('cancel variant gets dashed border on hover in light mode', () => {
    const { getByRole } = render(<Button variant="cancel">Cancel</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border-dashed');
  });

  test('cancel variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button variant="cancel">Cancel</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border-dashed');
  });

  test('cancel variant has no background change on hover in dark mode', () => {
    const { getByRole } = render(<Button variant="cancel">Cancel</Button>);
    const classList = getButtonClasses(getByRole('button')).split(' ');
    expect(classList).not.toContain('dark:hover:bg-white');
  });
});

describe('Button dark mode hover', () => {
  test('destructive variant gets transparent background on hover', () => {
    const { getByRole } = render(<Button variant="destructive">Delete</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:bg-transparent');
    expect(classes).not.toContain('hover:bg-white');
  });

  test('outline variant stays transparent on hover', () => {
    const { getByRole } = render(<Button variant="outline">Outline</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('bg-transparent');
    expect(classes).not.toContain('hover:bg-white');
  });

  test('outline variant gets dashed border on hover', () => {
    const { getByRole } = render(<Button variant="outline">Outline</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border-dashed');
  });

  test('success variant gets transparent background on hover', () => {
    const { getByRole } = render(<Button variant="success">New</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:bg-transparent');
    expect(classes).not.toContain('hover:bg-white');
  });
});

describe('Button accessibility', () => {
  test('a text button has no axe violations', async () => {
    const { container } = render(<Button>Save</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('an icon-only button with an accessible name has no axe violations', async () => {
    const { container } = render(
      <Button size="icon" aria-label="Close">
        <svg aria-hidden="true" viewBox="0 0 16 16" />
      </Button>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('asChild renders the child element with the button styles', () => {
    const { getByRole } = render(
      <Button asChild>
        <a href="/projects">Projects</a>
      </Button>
    );
    const link = getByRole('link', { name: 'Projects' });
    expect(link).toHaveAttribute('data-slot', 'button');
    expect(link.className).toContain('bg-primary');
  });

  test('a disabled button is exposed as disabled', () => {
    const { getByRole } = render(<Button disabled>Save</Button>);
    expect(getByRole('button')).toBeDisabled();
  });
});

describe('Destructive button text colour', () => {
  test('uses the destructive-foreground token, not a fixed white', () => {
    const { getByRole } = render(<Button variant="destructive">Delete</Button>);
    const classList = getByRole('button').className.split(' ');
    expect(classList).toContain('text-destructive-foreground');
    expect(classList).not.toContain('text-white');
  });
});

describe('ai-outline button variant', () => {
  test('has the AI border and text on a tinted fill', () => {
    const { getByRole } = render(<Button variant="ai-outline">Draft</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('border-ai');
    expect(classes).toContain('bg-ai-background');
    expect(classes).toContain('text-ai');
  });

  test('keeps its tint on hover and gains the dashed border and underline', () => {
    const { getByRole } = render(<Button variant="ai-outline">Draft</Button>);
    const classes = getButtonClasses(getByRole('button'));
    expect(classes).toContain('hover:border-dashed');
    expect(classes).toContain('hover:underline');
    expect(classes).not.toContain('hover:bg-transparent');
  });

  test('is a different look from the solid ai variant', () => {
    const solid = render(<Button variant="ai">Draft</Button>).getByRole('button').className;
    const outline = render(<Button variant="ai-outline">Draft</Button>).getAllByRole('button')[1]!
      .className;
    expect(solid).toContain('bg-ai ');
    expect(outline).not.toContain('bg-ai ');
  });

  test('with an icon and a label has no axe violations', async () => {
    const { container } = render(
      <Button variant="ai-outline">
        <svg aria-hidden="true" viewBox="0 0 24 24" />
        Draft with AI
      </Button>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Button icon prop', () => {
  test('puts a decorative icon before the text, and the text stays the name', () => {
    render(<Button icon={PlusIcon}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(button.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  test('is before the text by default, and after it with iconPosition="end"', () => {
    render(
      <>
        <Button icon={PlusIcon}>First</Button>
        <Button icon={PlusIcon} iconPosition="end">
          Last
        </Button>
      </>
    );
    expect(
      screen.getByRole('button', { name: 'First' }).firstElementChild?.tagName.toLowerCase()
    ).toBe('svg');
    const last = screen.getByRole('button', { name: 'Last' });
    expect(last.lastElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(last.firstChild?.nodeType).toBe(Node.TEXT_NODE);
    expect(last.lastElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  test('with asChild an end icon goes inside the link, after its text', () => {
    const { container } = render(
      <Button asChild icon={PlusIcon} iconPosition="end">
        <a href="/issues">Issues</a>
      </Button>
    );
    const link = screen.getByRole('link', { name: 'Issues' });
    expect(link.lastElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(link.firstChild?.nodeType).toBe(Node.TEXT_NODE);
    expect(container.firstElementChild).toBe(link);
  });

  test('draws no icon without the prop', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button').querySelector('svg')).toBeNull();
  });

  test('with asChild the icon goes inside the link, and the link is still the only element', () => {
    const { container } = render(
      <Button asChild icon={PlusIcon}>
        <a href="/issues">Issues</a>
      </Button>
    );
    const link = screen.getByRole('link', { name: 'Issues' });
    expect(link.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(link).toHaveAttribute('data-slot', 'button');
    expect(container.firstElementChild).toBe(link);
  });

  test('works with every variant and has no axe violations', async () => {
    const { container } = render(
      <>
        {(['default', 'outline', 'destructive', 'ai-outline', 'ghost'] as const).map((variant) => (
          <Button key={variant} variant={variant} icon={PlusIcon}>
            {variant}
          </Button>
        ))}
      </>
    );
    expect(container.querySelectorAll('button > svg')).toHaveLength(5);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Button outline border and the cancel alias', () => {
  test('the outline variant draws its edge in the control colour, so it can be seen', () => {
    render(<Button variant="outline">Outline</Button>);
    const classes = screen.getByRole('button').className;
    expect(classes).toContain('border-control');
    expect(classes).not.toContain('border-border');
  });

  test('cancel looks exactly like outline', () => {
    const outline = render(<Button variant="outline">A</Button>).getByRole('button').className;
    const cancel = render(<Button variant="cancel">B</Button>).getByRole('button', {
      name: 'B',
    }).className;
    expect(cancel).toBe(outline);
  });
});

describe('Button aria-disabled', () => {
  test('is dimmed and takes no pointer events, like a disabled button, but stays focusable', () => {
    render(<Button aria-disabled="true">Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.className).toContain('aria-disabled:opacity-50');
    expect(button.className).toContain('aria-disabled:pointer-events-none');
    button.focus();
    expect(document.activeElement).toBe(button);
  });
});

describe('Button outline and secondary fills', () => {
  test('outline has a transparent fill, so it takes the colour of whatever it sits on', () => {
    render(<Button variant="outline">Outline</Button>);
    const classes = screen.getByRole('button').className;
    expect(classes).toContain('bg-transparent');
    expect(classes).not.toContain('bg-background');
  });

  test('secondary has a grey fill and a visible edge in the control colour', () => {
    render(<Button variant="secondary">Secondary</Button>);
    const classes = screen.getByRole('button').className;
    expect(classes).toContain('bg-secondary');
    expect(classes).toContain('border-control');
    expect(classes).not.toContain('border-transparent');
  });

  test('secondary and outline differ by their fill, not their edge', () => {
    const secondary = render(<Button variant="secondary">A</Button>).getByRole('button').className;
    const outline = render(<Button variant="outline">B</Button>).getByRole('button', {
      name: 'B',
    }).className;
    expect(secondary).toContain('border-control');
    expect(outline).toContain('border-control');
    expect(secondary).toContain('bg-secondary');
    expect(outline).not.toContain('bg-secondary');
  });
});

describe('Button loading', () => {
  test('shows a spinner hidden from screen readers, keeps the text as the name, and is marked busy', () => {
    render(<Button loading>Draft with AI</Button>);
    const button = screen.getByRole('button', { name: 'Draft with AI' });
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.getAttribute('data-loading')).toBe('true');
    const spinner = button.querySelector('svg');
    expect(spinner?.getAttribute('aria-hidden')).toBe('true');
    expect(spinner?.getAttribute('class')).toContain('motion-safe:animate-spin');
  });

  test('has no spinner and is not busy when it is not loading', () => {
    render(<Button>Draft with AI</Button>);
    const button = screen.getByRole('button');
    expect(button.querySelector('svg')).toBeNull();
    expect(button.hasAttribute('aria-busy')).toBe(false);
    expect(button.hasAttribute('data-loading')).toBe(false);
  });

  test('ignores presses while loading, and works again when it stops', () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button loading onClick={onClick}>
        Save
      </Button>
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
    rerender(<Button onClick={onClick}>Save</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('stays focusable, because it is not disabled', () => {
    render(<Button loading>Save</Button>);
    const button = screen.getByRole('button') as HTMLButtonElement;
    expect(button.disabled).toBe(false);
    button.focus();
    expect(document.activeElement).toBe(button);
  });

  test('the spinner replaces the icon, on the same side', () => {
    const { rerender } = render(
      <Button icon={PlusIcon} loading>
        Add
      </Button>
    );
    const button = screen.getByRole('button');
    expect(button.querySelectorAll('svg')).toHaveLength(1);
    expect(button.querySelector('svg')?.getAttribute('class')).toContain('animate-spin');
    expect(button.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    rerender(
      <Button icon={PlusIcon} iconPosition="end" loading>
        Add
      </Button>
    );
    expect(screen.getByRole('button').lastElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(screen.getByRole('button').querySelectorAll('svg')).toHaveLength(1);
  });

  test('an ai-outline button has no axe violations while loading', async () => {
    const { container } = render(
      <Button variant="ai-outline" loading>
        Draft with AI
      </Button>
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
