import type * as React from 'react';

import { cn } from '../lib/cn.js';
import { Card, CardContent, CardDescription, CardHeader } from './card.js';

interface PageCardProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  /** An optional heading, rendered as an `h2` so it sits below the page's `h1`. */
  title?: string;
  /** Supporting text under the title. Only shown with a title. */
  description?: string;
  /** Removes the side padding so a table can run edge to edge. */
  flush?: boolean;
}

/**
 * The container page content sits in: a white, lightly bordered card with the standard padding. It
 * wraps `Card`, `CardHeader` and `CardContent` so a page does not have to assemble them each time.
 */
function PageCard({ title, description, flush, className, children, ...props }: PageCardProps) {
  return (
    <Card data-slot="page-card" className={cn(flush && 'py-0', className)} {...props}>
      {title ? (
        <CardHeader>
          <h2 className="leading-none font-semibold">{title}</h2>
          {description ? <CardDescription>{description}</CardDescription> : null}
        </CardHeader>
      ) : null}
      <CardContent className={cn(flush && 'px-0')}>{children}</CardContent>
    </Card>
  );
}

export { PageCard };
export type { PageCardProps };
