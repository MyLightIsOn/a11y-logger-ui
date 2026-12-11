import type * as React from 'react';
import { LoaderCircle, type LucideIcon } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '../lib/cn.js';

/** The look of the outline variant. `cancel` is the same, kept so existing code still works. */
const OUTLINE =
  'border border-control bg-transparent text-foreground hover:border-dashed hover:text-foreground hover:underline';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] text-sm font-medium transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none a11y-focus",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground border border-transparent hover:bg-transparent hover:border-dashed hover:border-primary hover:text-primary hover:underline',
        destructive:
          'bg-destructive text-destructive-foreground border border-transparent focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 hover:bg-transparent hover:border-dashed hover:border-destructive hover:text-destructive hover:underline',
        outline: OUTLINE,
        secondary:
          'bg-secondary text-secondary-foreground border border-control hover:bg-transparent hover:border-dashed hover:text-secondary-foreground hover:underline',
        ghost:
          'text-muted-foreground border border-transparent hover:bg-transparent hover:border-dashed hover:border-border hover:text-foreground hover:underline',
        success:
          'bg-success text-success-foreground border border-transparent focus-visible:ring-success/20 hover:bg-transparent hover:border-dashed hover:border-success hover:text-success hover:underline',
        ai: 'bg-ai text-white border border-transparent focus-visible:ring-ai/20 dark:focus-visible:ring-ai/40 hover:bg-transparent hover:border-dashed hover:border-ai hover:text-ai hover:underline',
        'ai-outline':
          'border border-ai bg-ai-background text-ai focus-visible:ring-ai/20 dark:focus-visible:ring-ai/40 hover:border-dashed hover:underline',
        /** @deprecated The same as `outline`. Use `outline`. */
        cancel: OUTLINE,
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-4 py-3 has-[>svg]:px-3 has-[>svg]:py-3',
        xs: "h-6 gap-1 rounded-[4px] px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 rounded-[4px] gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-11 rounded-[4px] px-6 has-[>svg]:px-4',
        icon: 'size-11',
        'icon-xs': "size-6 rounded-[4px] [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-8',
        'icon-lg': 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
    compoundVariants: [],
  }
);

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element with the button's styles instead of a `<button>`, e.g. a link. */
    asChild?: boolean;
    /** An icon shown before the text. It is decoration: hidden from screen readers, so the text stays the name. */
    icon?: LucideIcon;
    /**
     * Which side of the text the icon is on. `start` is before the text and `end` after it. They follow the text
     * direction, so in a right-to-left language `start` is on the right.
     */
    iconPosition?: 'start' | 'end';
    /**
     * The action is running. A spinner takes the place of the icon (or goes before the text if there is none), the
     * text stays so the button keeps its size, and a press does nothing. The button is not disabled, so it keeps
     * keyboard focus. It is marked `aria-busy`, but most screen readers do not announce that: say what is happening
     * in a live region too. The spinner stands still when the person has asked for reduced motion.
     */
    loading?: boolean;
  };

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  icon: Icon,
  iconPosition = 'start',
  loading = false,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';
  const spinner = <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />;
  // The spinner is the icon while loading, on the same side, so the layout does not jump.
  const adornment = (side: 'start' | 'end') =>
    side !== iconPosition ? null : loading ? spinner : Icon ? <Icon aria-hidden="true" /> : null;

  // With asChild the icon goes inside the child element (the link), not beside it. Slottable marks that child.
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={loading ? 'true' : undefined}
      aria-busy={loading ? true : undefined}
      className={cn(buttonVariants({ variant, size, className }), loading && 'cursor-progress')}
      onClick={loading ? (event: React.MouseEvent<HTMLElement>) => event.preventDefault() : onClick}
      {...props}
    >
      {adornment('start')}
      <Slot.Slottable>{children}</Slot.Slottable>
      {adornment('end')}
    </Comp>
  );
}

export { Button, buttonVariants, type ButtonProps };
