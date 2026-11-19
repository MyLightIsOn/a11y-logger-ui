import themeCss from '../../src/theme.css?raw';
import { focusRules } from '../focus.js';

const rules = focusRules(themeCss);

const colourName = (value: string) => {
  const token = /var\(--color-([\w-]+)\)/.exec(value)?.[1];
  return token ? `the ${token} colour` : value;
};

/** The numbers behind the focus indicator, read from theme.css. */
export function FocusFacts() {
  return (
    <dl className="grid max-w-xl grid-cols-[max-content_1fr] gap-x-6 gap-y-2 text-sm">
      <dt className="font-bold">Outline</dt>
      <dd>
        {rules.style}, {rules.width} wide, {rules.offset} away from the element
      </dd>
      <dt className="font-bold">Colour, light mode</dt>
      <dd>{colourName(rules.colour.light)}</dd>
      <dt className="font-bold">Colour, dark mode</dt>
      <dd>{colourName(rules.colour.dark)}</dd>
      <dt className="font-bold">On hover</dt>
      <dd>
        {rules.hover.width} wide, {rules.hover.offset} away, on elements with the{' '}
        <code className="font-mono text-xs">a11y-focus</code> class
      </dd>
    </dl>
  );
}
