import type { ReactNode } from 'react';

import { Badge } from '../../src/components/badge.js';
import { Button } from '../../src/components/button.js';
import { Input } from '../../src/components/input.js';
import { Select, SelectTrigger, SelectValue } from '../../src/components/select.js';
import { Switch } from '../../src/components/switch.js';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../src/components/tabs.js';
import { Textarea } from '../../src/components/textarea.js';
import { useMeasure } from './Measure.js';

const th = 'border-b px-3 py-2 text-left text-xs font-bold';
const td = 'border-b px-3 py-2 align-middle text-sm';
const code = 'font-mono text-xs';

function RadiusRow({ name, className }: { name: string; className: string }) {
  const [ref, m] = useMeasure<HTMLDivElement>();
  return (
    <tr>
      <th scope="row" className={`${td} text-left font-normal`}>
        <code className={code}>{name}</code>
      </th>
      <td className={td}>
        <div
          ref={ref}
          aria-hidden="true"
          className={`size-14 border-2 border-foreground bg-muted ${className}`}
        />
      </td>
      <td className={td}>{m ? (parseFloat(m.radius) > 1000 ? 'Fully round' : m.radius) : ''}</td>
    </tr>
  );
}

/** Each radius utility, with the value it resolves to in the current theme. */
export function RadiusScale() {
  return (
    <table className="w-full max-w-xl border-collapse">
      <caption className="sr-only">Radius utilities and what they resolve to</caption>
      <thead>
        <tr>
          <th scope="col" className={th}>
            Utility
          </th>
          <th scope="col" className={th}>
            Sample
          </th>
          <th scope="col" className={th}>
            Radius
          </th>
        </tr>
      </thead>
      <tbody>
        <RadiusRow name="rounded-none" className="rounded-none" />
        <RadiusRow name="rounded-sm" className="rounded-sm" />
        <RadiusRow name="rounded-md" className="rounded-md" />
        <RadiusRow name="rounded-lg" className="rounded-lg" />
        <RadiusRow name="rounded-xl" className="rounded-xl" />
        <RadiusRow name="rounded-2xl" className="rounded-2xl" />
        <RadiusRow name="rounded-[4px]" className="rounded-[4px]" />
        <RadiusRow name="rounded-full" className="rounded-full" />
      </tbody>
    </table>
  );
}

function TypeRow({ name, className }: { name: string; className: string }) {
  const [ref, m] = useMeasure<HTMLParagraphElement>();
  return (
    <tr>
      <th scope="row" className={`${td} text-left font-normal`}>
        <code className={code}>{name}</code>
      </th>
      <td className={td}>
        <p ref={ref} className={className}>
          Log issues faster
        </p>
      </td>
      <td className={td}>{m?.fontSize}</td>
      <td className={td}>{m?.lineHeight}</td>
    </tr>
  );
}

/** The type sizes and weights the components use, measured from real text. */
export function TypeScale() {
  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">Type sizes and weights</caption>
      <thead>
        <tr>
          <th scope="col" className={th}>
            Utility
          </th>
          <th scope="col" className={th}>
            Sample
          </th>
          <th scope="col" className={th}>
            Size
          </th>
          <th scope="col" className={th}>
            Line height
          </th>
        </tr>
      </thead>
      <tbody>
        <TypeRow name="text-xs" className="text-xs" />
        <TypeRow name="text-sm" className="text-sm" />
        <TypeRow name="text-base" className="text-base" />
        <TypeRow name="text-lg" className="text-lg" />
        <TypeRow name="text-xl" className="text-xl" />
        <TypeRow name="text-2xl" className="text-2xl" />
        <TypeRow name="font-medium" className="text-sm font-medium" />
        <TypeRow name="font-semibold" className="text-sm font-semibold" />
        <TypeRow name="font-bold" className="text-sm font-bold" />
      </tbody>
    </table>
  );
}

/** The font the current theme resolves for body text. */
export function FontFamilyName() {
  const [ref, m] = useMeasure<HTMLSpanElement>();
  return (
    <span ref={ref} className="font-sans">
      {m?.fontFamily ?? 'Geist'}
    </span>
  );
}

function SizeRow({ name, size, children }: { name: string; size: string; children: ReactNode }) {
  const [ref, m] = useMeasure<HTMLSpanElement>();
  return (
    <tr>
      <th scope="row" className={`${td} text-left font-normal`}>
        {name}
      </th>
      <td className={td}>
        <code className={code}>{size}</code>
      </td>
      <td className={td}>
        <span ref={ref} className="inline-flex">
          {children}
        </span>
      </td>
      <td className={td}>{m?.height}</td>
      <td className={td}>{m?.width}</td>
    </tr>
  );
}

/** Height and width of each component at each size, measured from the rendered component. */
export function ComponentSizes() {
  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">Component sizes, measured from the rendered components</caption>
      <thead>
        <tr>
          <th scope="col" className={th}>
            Component
          </th>
          <th scope="col" className={th}>
            Size prop
          </th>
          <th scope="col" className={th}>
            Sample
          </th>
          <th scope="col" className={th}>
            Height
          </th>
          <th scope="col" className={th}>
            Width
          </th>
        </tr>
      </thead>
      <tbody>
        <SizeRow name="Button" size="xs">
          <Button size="xs">Save</Button>
        </SizeRow>
        <SizeRow name="Button" size="sm">
          <Button size="sm">Save</Button>
        </SizeRow>
        <SizeRow name="Button" size="default">
          <Button>Save</Button>
        </SizeRow>
        <SizeRow name="Button" size="lg">
          <Button size="lg">Save</Button>
        </SizeRow>
        <SizeRow name="Button" size="icon-xs">
          <Button size="icon-xs" aria-label="Example">
            <span aria-hidden="true">+</span>
          </Button>
        </SizeRow>
        <SizeRow name="Button" size="icon-sm">
          <Button size="icon-sm" aria-label="Example">
            <span aria-hidden="true">+</span>
          </Button>
        </SizeRow>
        <SizeRow name="Button" size="icon">
          <Button size="icon" aria-label="Example">
            <span aria-hidden="true">+</span>
          </Button>
        </SizeRow>
        <SizeRow name="Button" size="icon-lg">
          <Button size="icon-lg" aria-label="Example">
            <span aria-hidden="true">+</span>
          </Button>
        </SizeRow>
        <SizeRow name="Input" size="one size">
          <Input aria-label="Example" className="w-40" />
        </SizeRow>
        <SizeRow name="Textarea" size="one size (minimum)">
          <Textarea aria-label="Example" className="w-40" />
        </SizeRow>
        <SizeRow name="Select trigger" size="default">
          <Select>
            <SelectTrigger aria-label="Example" className="w-40">
              <SelectValue placeholder="Choose" />
            </SelectTrigger>
          </Select>
        </SizeRow>
        <SizeRow name="Select trigger" size="sm">
          <Select>
            <SelectTrigger aria-label="Example" size="sm" className="w-40">
              <SelectValue placeholder="Choose" />
            </SelectTrigger>
          </Select>
        </SizeRow>
        <SizeRow name="Switch" size="default">
          <Switch aria-label="Example" />
        </SizeRow>
        <SizeRow name="Switch" size="sm">
          <Switch aria-label="Example" size="sm" />
        </SizeRow>
        <SizeRow name="Badge" size="one size">
          <Badge>Critical</Badge>
        </SizeRow>
        <SizeRow name="Tabs list" size="one size">
          <Tabs defaultValue="a">
            <TabsList aria-label="Example">
              <TabsTrigger value="a">One</TabsTrigger>
              <TabsTrigger value="b">Two</TabsTrigger>
            </TabsList>
            <TabsContent value="a" className="sr-only">
              One
            </TabsContent>
          </Tabs>
        </SizeRow>
      </tbody>
    </table>
  );
}
