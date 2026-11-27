import type * as React from 'react';

import { cn } from '../lib/cn.js';

type SeverityLevel = 'critical' | 'high' | 'medium' | 'low';

const LEVELS: Record<SeverityLevel, { pill: string; fill: string; shape: React.ReactElement }> = {
  critical: {
    pill: 'border-red-500 bg-red-500/20 text-red-900',
    fill: 'fill-red-500',
    shape: <circle cx="5" cy="5" r="5" />,
  },
  high: {
    pill: 'border-orange-500 bg-orange-500/20 text-orange-900',
    fill: 'fill-orange-500',
    shape: <polygon points="5,0 10,10 0,10" />,
  },
  medium: {
    pill: 'border-yellow-500 bg-yellow-500/20 text-yellow-900',
    fill: 'fill-yellow-500',
    shape: <polygon points="5,0 10,5 5,10 0,5" />,
  },
  low: {
    pill: 'border-blue-500 bg-blue-500/20 text-blue-900',
    fill: 'fill-blue-500',
    shape: <rect width="10" height="10" />,
  },
};

interface SeverityBadgeProps extends React.ComponentProps<'span'> {
  /** How severe it is. Picks the colour and the shape. */
  level: SeverityLevel;
  /** The word to show, such as "Critical". The app supplies it, so it can be translated. */
  label: string;
}

/**
 * A severity as a pill with a coloured, solid shape and the label. Each level has its own shape
 * (circle, triangle, diamond, square) so it is never told apart by colour alone.
 */
function SeverityBadge({ level, label, className, ...props }: SeverityBadgeProps) {
  const { pill, fill, shape } = LEVELS[level];
  return (
    <span
      data-slot="severity-badge"
      data-level={level}
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap dark:text-white',
        pill,
        className
      )}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 0 10 10" className={cn('size-2 shrink-0', fill)}>
        {shape}
      </svg>
      {label}
    </span>
  );
}

export { SeverityBadge };
export type { SeverityBadgeProps, SeverityLevel };
