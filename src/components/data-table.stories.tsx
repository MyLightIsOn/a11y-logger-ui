import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './badge.js';
import { Button } from './button.js';
import { DataTable, type DataTableColumn } from './data-table.js';
import { PageCard } from './page-card.js';

interface Issue {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: string;
}

const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'] as const;
const ORDER: Record<Issue['severity'], number> = { Critical: 0, High: 1, Medium: 2, Low: 3 };
const issues: Issue[] = Array.from({ length: 23 }, (_, i) => ({
  id: `I-${i + 1}`,
  title: `Issue number ${i + 1}`,
  severity: SEVERITIES[i % 4]!,
  status: i % 3 === 0 ? 'Resolved' : 'Open',
}));

const columns: DataTableColumn<Issue>[] = [
  {
    key: 'id',
    header: 'ID',
    render: (r) => r.id,
    sort: (a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }),
  },
  {
    key: 'title',
    header: 'Title',
    render: (r) => r.title,
    sort: (a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }),
  },
  {
    key: 'severity',
    header: 'Severity',
    render: (r) => <Badge variant="outline">{r.severity}</Badge>,
    sort: (a, b) => ORDER[a.severity] - ORDER[b.severity],
  },
  { key: 'status', header: 'Status', render: (r) => r.status },
];

const meta = {
  title: 'Components/DataTable',
  component: DataTable<Issue>,
  args: { columns, rows: issues.slice(0, 5), empty: <p>No issues.</p>, caption: 'Issues' },
  decorators: [(Story) => <PageCard>{Story()}</PageCard>],
  parameters: {
    docs: {
      description: {
        component: `A table of records with sortable column headings, optional pages, and its own loading, error and empty states.

**Use it for**

- A list people scan, sort and page through: issues, assessments, reports.
- Put it in a PageCard. The table adds no padding of its own.

**Avoid it for**

- Layout. Use it for data with column headings.
- Very large lists. Sorting and paging happen in the browser, so page on the server when the list is long.

**Accessibility**

- A sortable heading is a button, and the \`th\` reports \`aria-sort\` as ascending, descending or none.
- Pass \`caption\` so the table has a name. It is hidden visually.
- The loading state announces itself. The error state is an alert and can offer a retry.
- Every string the table says (loading, retry, page labels) can be replaced through \`labels\`.
- \`heading\` renders a live \`h2\`, so a change in the count is announced.`,
      },
    },
  },
} satisfies Meta<typeof DataTable<Issue>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sortable: Story = {
  args: { defaultSort: { key: 'severity', dir: 'asc' } },
};

export const Paginated: Story = {
  args: { rows: issues, paginate: true },
};

export const WithHeading: Story = {
  args: {
    rows: issues,
    paginate: true,
    heading: (shown) => `Issues (${shown}) out of ${issues.length} showing`,
  },
};

export const Loading: Story = { args: { rows: [], loading: true } };

export const ErrorState: Story = {
  args: {
    rows: [],
    error: 'Issues could not be loaded. Nothing has been lost.',
    onRetry: () => {},
  },
};

export const Empty: Story = {
  args: {
    rows: [],
    empty: (
      <div className="flex flex-col items-center gap-2 p-10 text-center">
        <p className="font-semibold">No issues yet</p>
        <Button>Log an issue</Button>
      </div>
    ),
  },
};
