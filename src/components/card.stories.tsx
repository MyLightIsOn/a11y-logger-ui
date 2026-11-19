import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './badge.js';
import { Button } from './button.js';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card.js';

const meta = {
  title: 'Components/Card',
  component: Card,
  decorators: [(Story) => <div className="max-w-md">{Story()}</div>],
  parameters: {
    docs: {
      description: {
        component: `Groups related information in one box.

**Use it for**

- A summary of one thing: a project, an assessment, a report.
- A few related facts and actions that belong together.

**Avoid it for**

- Wrapping a whole page, or putting a card inside a card.
- Making the whole card a click target with an \`onClick\` on the box. Put a link on the title instead, so keyboard and screen reader users can reach it.

**Accessibility**

- \`CardTitle\` renders a \`div\`, not a heading. Put a real heading inside it at the right level for the page.
- Write the parts in the order they should be read: title, description, content, footer.`,
      },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Compose a card from its parts: header, content and footer are all optional. */
export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Northgate website audit</CardTitle>
        <CardDescription>WCAG 2.2 AA, 14 pages, started 3 November.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">12 issues open, 3 of them critical.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Open</Button>
        <Button size="sm" variant="outline">
          Export
        </Button>
      </CardFooter>
    </Card>
  ),
};

/** `CardAction` sits at the end of the header row, beside the title and description. */
export const WithAction: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Alderton portal</CardTitle>
        <CardDescription>Assessment in progress.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Draft</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Last updated yesterday.</p>
      </CardContent>
    </Card>
  ),
};

/** Give the header or footer a border with `className="border-b"` or `"border-t"`. */
export const WithDividers: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader className="border-b">
        <CardTitle>Luminary app</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Keyboard and screen reader testing is complete.</p>
      </CardContent>
      <CardFooter className="border-t">
        <span className="text-muted-foreground text-sm">Updated 2 days ago</span>
      </CardFooter>
    </Card>
  ),
};
