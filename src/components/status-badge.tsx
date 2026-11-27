import type * as React from 'react';

import { cn } from '../lib/cn.js';
import { Badge } from './badge.js';

type StatusTone = 'blue' | 'green' | 'amber' | 'teal' | 'red' | 'gray';

const TONES: Record<StatusTone, string> = {
  blue: 'border-blue-500 bg-blue-100',
  green: 'border-green-500 bg-green-100',
  amber: 'border-amber-500 bg-amber-100',
  teal: 'border-teal-500 bg-teal-100',
  red: 'border-red-500 bg-red-100',
  gray: 'border-gray-500 bg-gray-100',
};

interface StatusBadgeProps extends Omit<React.ComponentProps<typeof Badge>, 'variant'> {
  /** The colour family. The app decides which status gets which. */
  tone: StatusTone;
  /** The word to show, such as "Open". The app supplies it, so it can be translated. */
  label: string;
}

/** A status as a pill with a tinted fill and border. The label carries the meaning, the tone backs it up. */
function StatusBadge({ tone, label, className, ...props }: StatusBadgeProps) {
  return (
    <Badge
      data-slot="status-badge"
      data-tone={tone}
      className={cn('border text-primary dark:text-primary-foreground', TONES[tone], className)}
      {...props}
    >
      {label}
    </Badge>
  );
}

export { StatusBadge };
export type { StatusBadgeProps, StatusTone };
