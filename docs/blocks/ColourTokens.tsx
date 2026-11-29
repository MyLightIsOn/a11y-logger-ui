import { Fragment } from 'react';

import themeCss from '../../src/theme.css?raw';
import { contrast, isOpaque, tokensFor, type Mode } from '../colour.js';
import { TEXT_PAIRS, UI_PAIRS, type Pair, type Side } from './colour-pairs.js';

const MODES: Mode[] = ['light', 'dark'];
const tokens = { light: tokensFor(themeCss, 'light'), dark: tokensFor(themeCss, 'dark') };

/** Token names that have a Tailwind utility, from the `--color-x: var(--x)` lines in `@theme`. */
const utilities = new Set(
  [...themeCss.matchAll(/--color-([\w-]+):\s*var\(--[\w-]+\)/g)].map((m) => m[1] as string)
);

const GROUPS: { title: string; match: (name: string) => boolean }[] = [
  {
    title: 'Surfaces',
    match: (n) =>
      [
        'background',
        'foreground',
        'card',
        'card-foreground',
        'popover',
        'popover-foreground',
        'form-background',
      ].includes(n),
  },
  {
    title: 'Actions and neutral fills',
    match: (n) =>
      [
        'primary',
        'primary-foreground',
        'secondary',
        'secondary-foreground',
        'accent',
        'accent-foreground',
        'muted',
        'muted-foreground',
      ].includes(n),
  },
  {
    title: 'Status',
    match: (n) =>
      [
        'destructive',
        'destructive-foreground',
        'success',
        'success-foreground',
        'ai',
        'ai-background',
      ].includes(n),
  },
  { title: 'Lines and focus', match: (n) => ['border', 'input', 'control', 'ring'].includes(n) },
  { title: 'Charts', match: (n) => n.startsWith('chart-') || n.startsWith('severity-chart-') },
  { title: 'Sidebar', match: (n) => n.startsWith('sidebar') },
];

function groupedNames() {
  const all = Object.keys(tokens.light).filter((n) => n !== 'radius');
  const used = new Set<string>();
  const groups = GROUPS.map((g) => {
    const names = all.filter((n) => g.match(n));
    names.forEach((n) => used.add(n));
    return { title: g.title, names };
  });
  const rest = all.filter((n) => !used.has(n));
  if (rest.length) groups.push({ title: 'Other', names: rest });
  return groups.filter((g) => g.names.length);
}

function Swatch({ value }: { value: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-6 shrink-0 rounded-[4px] border border-foreground/30 align-middle"
      style={{ background: value }}
    />
  );
}

const th = 'border-b px-3 py-2 text-left text-xs font-bold';
const td = 'border-b px-3 py-2 align-middle text-sm';
const code = 'font-mono text-xs';

/** Every colour token, with its light and dark value. */
export function ColourPalette() {
  return (
    <div className="grid gap-8">
      {groupedNames().map((group) => (
        <table key={group.title} className="w-full border-collapse">
          <caption className="pb-2 text-left text-base font-semibold">{group.title}</caption>
          <thead>
            <tr>
              <th scope="col" className={th}>
                Token
              </th>
              <th scope="col" className={th}>
                Light
              </th>
              <th scope="col" className={th}>
                Dark
              </th>
              <th scope="col" className={th}>
                Tailwind
              </th>
            </tr>
          </thead>
          <tbody>
            {group.names.map((name) => (
              <tr key={name}>
                <th scope="row" className={`${td} text-left font-normal`}>
                  <code className={code}>--{name}</code>
                </th>
                {MODES.map((mode) => {
                  const value = tokens[mode][name];
                  return (
                    <td key={mode} className={td}>
                      {value ? (
                        <span className="flex items-center gap-2">
                          <Swatch value={value} />
                          <code className={code}>{value}</code>
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Not set</span>
                      )}
                    </td>
                  );
                })}
                <td className={td}>
                  {utilities.has(name) ? (
                    <code className={code}>bg-{name}</code>
                  ) : (
                    <span className="text-muted-foreground">var(--{name}) only</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

function resolve(side: Side, mode: Mode): string | undefined {
  return 'token' in side ? tokens[mode][side.token] : side.value;
}

function describe(side: Side): string {
  return 'token' in side ? `--${side.token}` : side.label;
}

function Result({ pair, mode }: { pair: Pair; mode: Mode }) {
  const fg = resolve(pair.foreground, mode);
  const bg = resolve(pair.background, mode);
  if (!fg || !bg || !isOpaque(fg) || !isOpaque(bg)) {
    return <span className="text-muted-foreground">Not measurable</span>;
  }
  const ratio = contrast(fg, bg);
  const passes = ratio >= pair.threshold;
  return (
    <span className="flex flex-col">
      <span className="font-mono text-sm">{ratio.toFixed(2)}:1</span>
      <span className={`text-xs ${passes ? '' : 'font-bold'}`}>
        {passes ? `Meets ${pair.threshold}:1` : `Below ${pair.threshold}:1`}
      </span>
    </span>
  );
}

/** The pairing as shapes, not text: a bar in the foreground colour on a block of the background. */
function Sample({ pair, mode }: { pair: Pair; mode: Mode }) {
  const fg = resolve(pair.foreground, mode);
  const bg = resolve(pair.background, mode);
  if (!fg || !bg) return null;
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-8 w-14 items-center justify-center rounded-[4px] border border-foreground/30"
      style={{ background: bg }}
    >
      <span className="h-2 w-8 rounded-full" style={{ background: fg }} />
    </span>
  );
}

function ContrastTable({ title, pairs }: { title: string; pairs: Pair[] }) {
  return (
    <table className="w-full border-collapse">
      <caption className="pb-2 text-left text-base font-semibold">{title}</caption>
      <thead>
        <tr>
          <th scope="col" className={th}>
            Pairing
          </th>
          <th scope="col" className={th}>
            Light
          </th>
          <th scope="col" className={th}>
            Light ratio
          </th>
          <th scope="col" className={th}>
            Dark
          </th>
          <th scope="col" className={th}>
            Dark ratio
          </th>
        </tr>
      </thead>
      <tbody>
        {pairs.map((pair) => (
          <tr key={pair.use}>
            <th scope="row" className={`${td} text-left font-normal`}>
              {pair.use}
              <br />
              <code className={`${code} text-muted-foreground`}>
                {describe(pair.foreground)} on {describe(pair.background)}
              </code>
            </th>
            {MODES.map((mode) => (
              <Fragment key={mode}>
                <td className={td}>
                  <Sample pair={pair} mode={mode} />
                </td>
                <td className={td}>
                  <Result pair={pair} mode={mode} />
                </td>
              </Fragment>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Contrast ratios for the pairings the components rely on, measured from the tokens. */
export function ContrastTables() {
  return (
    <div className="grid gap-8">
      <ContrastTable title="Text (WCAG 1.4.3, 4.5:1)" pairs={TEXT_PAIRS} />
      <ContrastTable title="Borders and focus indicators (WCAG 1.4.11, 3:1)" pairs={UI_PAIRS} />
    </div>
  );
}
