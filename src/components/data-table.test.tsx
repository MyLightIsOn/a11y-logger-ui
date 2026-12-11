import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { DataTable, type DataTableColumn } from './data-table.js';

interface Row {
  n: number;
  name: string;
}

const columns: DataTableColumn<Row>[] = [
  {
    key: 'name',
    header: 'Name',
    render: (r) => r.name,
    sort: (a, b) => a.name.localeCompare(b.name),
  },
  { key: 'n', header: 'Number', render: (r) => String(r.n) },
];
const few: Row[] = [
  { n: 1, name: 'b' },
  { n: 2, name: 'c' },
  { n: 3, name: 'a' },
];
const many: Row[] = Array.from({ length: 23 }, (_, n) => ({ n, name: `row ${n}` }));
const bodyRows = () => screen.getAllByRole('row').slice(1);

describe('DataTable', () => {
  test('has no axe violations', async () => {
    const { container } = render(
      <DataTable caption="Things" columns={columns} rows={few} empty={<p>none</p>} paginate />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('shows rows, and the empty, loading and error states', () => {
    const { rerender } = render(<DataTable columns={columns} rows={few} empty={<p>none</p>} />);
    expect(bodyRows()).toHaveLength(3);
    rerender(<DataTable columns={columns} rows={[]} empty={<p>none</p>} />);
    expect(screen.getByText('none')).toBeInTheDocument();
    rerender(<DataTable columns={columns} rows={[]} empty={<p>none</p>} loading />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading…');
    rerender(<DataTable columns={columns} rows={[]} empty={<p>none</p>} error="Could not load" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Could not load');
  });

  test('the retry button has a decorative icon before its text', () => {
    render(<DataTable columns={columns} rows={[]} empty={null} error="Oops" onRetry={() => {}} />);
    const retry = screen.getByRole('button', { name: 'Try again' });
    expect(retry.firstElementChild?.tagName.toLowerCase()).toBe('svg');
    expect(retry.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  test('the error state offers a retry', async () => {
    const onRetry = vi.fn();
    render(<DataTable columns={columns} rows={[]} empty={null} error="Oops" onRetry={onRetry} />);
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  test('sorts ascending then descending, and reports it with aria-sort', async () => {
    render(<DataTable columns={columns} rows={few} empty={null} />);
    const header = screen.getByRole('columnheader', { name: 'Name' });
    expect(header).toHaveAttribute('aria-sort', 'none');
    expect(screen.getByRole('columnheader', { name: 'Number' })).not.toHaveAttribute('aria-sort');
    await userEvent.click(screen.getByRole('button', { name: 'Name' }));
    expect(bodyRows().map((r) => within(r).getAllByRole('cell')[0]?.textContent)).toEqual([
      'a',
      'b',
      'c',
    ]);
    expect(header).toHaveAttribute('aria-sort', 'ascending');
    await userEvent.click(screen.getByRole('button', { name: 'Name' }));
    expect(bodyRows().map((r) => within(r).getAllByRole('cell')[0]?.textContent)).toEqual([
      'c',
      'b',
      'a',
    ]);
    expect(header).toHaveAttribute('aria-sort', 'descending');
  });

  test('headers look the same whether or not the column sorts', () => {
    render(<DataTable columns={columns} rows={few} empty={null} />);
    const button = screen.getByRole('button', { name: 'Name' });
    for (const header of screen.getAllByRole('columnheader')) {
      expect(header).toHaveClass('text-foreground', 'text-sm', 'font-medium');
    }
    expect(button).toHaveClass('text-foreground', 'text-sm', 'font-medium');
    expect(button).not.toHaveClass('text-muted-foreground', 'font-semibold');
  });

  test('the sort button is 44px tall', () => {
    render(<DataTable columns={columns} rows={few} empty={null} />);
    const button = screen.getByRole('button', { name: 'Name' });
    expect(button).toHaveClass('h-11');
    expect(button).not.toHaveClass('h-8');
  });

  test('defaultSort sorts on first render', () => {
    render(
      <DataTable
        columns={columns}
        rows={few}
        empty={null}
        defaultSort={{ key: 'name', dir: 'desc' }}
      />
    );
    expect(within(bodyRows()[0]!).getAllByRole('cell')[0]).toHaveTextContent('c');
  });

  test('the heading is an h2 given the number of rows on the page', () => {
    render(
      <DataTable
        columns={columns}
        rows={many}
        empty={null}
        paginate
        heading={(n) => `Showing ${n}`}
      />
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Showing 10' })).toBeInTheDocument();
  });

  test('pages ten rows at a time and disables the first and last page buttons', () => {
    render(<DataTable columns={columns} rows={many} empty={null} paginate />);
    expect(bodyRows()).toHaveLength(10);
    expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(screen.getByText('Page 3 of 3')).toBeInTheDocument();
    expect(bodyRows()).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });

  test('changing the rows per page goes back to page 1', async () => {
    render(<DataTable columns={columns} rows={many} empty={null} paginate />);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    await userEvent.click(screen.getByRole('combobox', { name: 'Rows per page' }));
    await userEvent.click(await screen.findByRole('option', { name: '25' }));
    expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();
    expect(bodyRows()).toHaveLength(23);
  });

  test('a new set of rows goes back to page 1', () => {
    const { rerender } = render(<DataTable columns={columns} rows={many} empty={null} paginate />);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    rerender(<DataTable columns={columns} rows={many.slice(0, 15)} empty={null} paginate />);
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
  });

  test('labels can be replaced for another language', () => {
    render(
      <DataTable
        columns={columns}
        rows={many}
        empty={null}
        paginate
        labels={{
          rowsPerPage: 'Lignes',
          nextPage: 'Suivante',
          pageOf: (p, t) => `Page ${p} sur ${t}`,
        }}
      />
    );
    expect(screen.getByText('Page 1 sur 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Suivante' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Lignes' })).toBeInTheDocument();
  });
});
