'use client';

import * as React from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsUpDown,
  RotateCw,
  TriangleAlert,
} from 'lucide-react';

import { cn } from '../lib/cn.js';
import { Button } from './button.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select.js';

type SortDir = 'asc' | 'desc';

interface DataTableColumn<T> {
  /** Unique within the table. Also what `defaultSort` refers to. */
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  /** Classes for this column's header and cells, for example a width. */
  className?: string;
  /** Makes the column sortable. Compare two rows in ascending order. */
  sort?: (a: T, b: T) => number;
}

/** Every string the table says itself, so an app can translate them. */
interface DataTableLabels {
  loading: string;
  retry: string;
  rowsPerPage: string;
  previousPage: string;
  nextPage: string;
  pageOf: (page: number, total: number) => string;
}

const DEFAULT_LABELS: DataTableLabels = {
  loading: 'Loading…',
  retry: 'Try again',
  rowsPerPage: 'Rows per page',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  pageOf: (page, total) => `Page ${page} of ${total}`,
};

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  /** Shown instead of the table when there are no rows. */
  empty: React.ReactNode;
  loading?: boolean;
  /** Shown instead of the table, with a "Try again" button when `onRetry` is given. */
  error?: string;
  onRetry?: () => void;
  /** Names the table for screen readers. Not shown. */
  caption?: string;
  rowKey?: (row: T) => string;
  className?: string;
  /** Column key and direction to sort by on first render. The column needs a `sort`. */
  defaultSort?: { key: string; dir: SortDir };
  /** Splits the rows into pages, with a rows-per-page select and previous and next buttons. */
  paginate?: boolean;
  /** Choices in the rows-per-page select. The first is the starting page size. */
  pageSizes?: number[];
  /** An `h2` above the table. It is given the number of rows on the current page. */
  heading?: (shown: number) => React.ReactNode;
  labels?: Partial<DataTableLabels>;
}

const SKELETON_ROWS = 6;
const SKELETON_WIDTHS = ['w-4/5', 'w-3/5', 'w-2/3', 'w-1/2'];

function ariaSort(active: SortDir | undefined): React.AriaAttributes['aria-sort'] {
  return active === 'asc' ? 'ascending' : active === 'desc' ? 'descending' : 'none';
}

function DataTable<T>({
  columns,
  rows,
  empty,
  loading,
  error,
  onRetry,
  caption,
  rowKey,
  className,
  defaultSort,
  paginate,
  pageSizes = [10, 25, 50],
  heading,
  labels: labelOverrides,
}: DataTableProps<T>) {
  const labels = { ...DEFAULT_LABELS, ...labelOverrides };
  const pageSizeId = React.useId();
  const [sort, setSort] = React.useState<{ key: string; dir: SortDir } | undefined>(defaultSort);
  const [pageSize, setPageSize] = React.useState(pageSizes[0] ?? 10);
  const [page, setPage] = React.useState(1);

  // A new set of rows (a filter changed, the data reloaded) starts again at page 1.
  const [seenRows, setSeenRows] = React.useState(rows);
  if (seenRows !== rows) {
    setSeenRows(rows);
    setPage(1);
  }

  const sortColumn = columns.find((c) => c.key === sort?.key && c.sort);
  const sorted =
    sortColumn?.sort && sort
      ? [...rows].sort((a, b) => (sort.dir === 'asc' ? 1 : -1) * sortColumn.sort!(a, b))
      : rows;
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, totalPages);
  const visible = paginate ? sorted.slice((current - 1) * pageSize, current * pageSize) : sorted;

  function toggleSort(key: string) {
    setPage(1);
    setSort((cur) =>
      cur?.key === key && cur.dir === 'asc' ? { key, dir: 'desc' } : { key, dir: 'asc' }
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        data-slot="data-table-error"
        className="border-destructive flex flex-wrap items-center gap-4 rounded-md border p-4"
      >
        <TriangleAlert aria-hidden="true" className="text-destructive size-5 shrink-0" />
        <p className="flex-1">{error}</p>
        {onRetry ? (
          <Button variant="outline" icon={RotateCw} className="min-h-11" onClick={onRetry}>
            {labels.retry}
          </Button>
        ) : null}
      </div>
    );
  }
  if (!loading && rows.length === 0) return <>{empty}</>;

  return (
    <div data-slot="data-table" aria-busy={loading || undefined}>
      {loading ? (
        <p role="status" className="sr-only">
          {labels.loading}
        </p>
      ) : null}
      {heading && !loading ? (
        <h2 aria-live="polite" className="mb-2 text-lg font-semibold">
          {heading(visible.length)}
        </h2>
      ) : null}
      <table className={cn('w-full caption-bottom text-sm', className)}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-border border-b">
            {columns.map((c) => {
              const active = sortColumn?.key === c.key ? sort?.dir : undefined;
              const Icon =
                active === 'asc' ? ChevronUp : active === 'desc' ? ChevronDown : ChevronsUpDown;
              return (
                <th
                  key={c.key}
                  scope="col"
                  aria-sort={c.sort ? ariaSort(active) : undefined}
                  className={cn(
                    'text-foreground h-11 px-2 text-left align-middle text-sm font-medium whitespace-nowrap',
                    c.className
                  )}
                >
                  {c.sort ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-foreground -ml-3 h-11"
                      onClick={() => toggleSort(c.key)}
                    >
                      {c.header}
                      <Icon className="ml-1 size-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        {loading ? (
          <tbody aria-hidden="true">
            {Array.from({ length: SKELETON_ROWS }, (_, r) => (
              <tr key={r} className="border-border border-b">
                {columns.map((c, i) => (
                  <td key={c.key} className="p-2">
                    <div
                      className={cn(
                        'bg-muted-foreground/20 h-5 animate-pulse rounded motion-reduce:animate-none',
                        SKELETON_WIDTHS[(r + i) % SKELETON_WIDTHS.length]
                      )}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody>
            {visible.map((row, i) => (
              <tr
                key={rowKey ? rowKey(row) : i}
                className="border-border hover:bg-muted/50 border-b transition-colors last:border-0"
              >
                {columns.map((c) => (
                  <td key={c.key} className={cn('p-2 align-middle text-sm', c.className)}>
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        )}
      </table>
      {paginate && !loading ? (
        <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 px-1 py-2 text-sm">
          <div className="flex items-center gap-2">
            <label htmlFor={pageSizeId} className="select-none">
              {labels.rowsPerPage}
            </label>
            <Select
              value={String(pageSize)}
              onValueChange={(v) => {
                setPageSize(Number(v));
                setPage(1);
              }}
            >
              <SelectTrigger id={pageSizeId} className="w-auto text-sm data-[size=default]:h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizes.map((n) => (
                  <SelectItem key={n} value={String(n)} className="min-h-11">
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-1">
            <span role="status" className="mx-2">
              {labels.pageOf(current, totalPages)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11 min-w-11"
              aria-label={labels.previousPage}
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11 min-w-11"
              aria-label={labels.nextPage}
              disabled={current === totalPages}
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export { DataTable };
export type { DataTableColumn, DataTableLabels, DataTableProps };
