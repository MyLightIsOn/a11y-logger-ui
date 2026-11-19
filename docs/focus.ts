/** Reads the focus rules out of theme.css so the Focus page shows what the stylesheet really does. */

export interface FocusRules {
  style: string;
  width: string;
  offset: string;
  colour: { light: string; dark: string };
  hover: { width: string; offset: string };
}

/** Declarations of the first rule whose selector list matches `selector` exactly as written. */
function declarations(css: string, selector: RegExp): Record<string, string> {
  const rule = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find((m) => selector.test(m[1] ?? ''));
  const result: Record<string, string> = {};
  for (const [, name, value] of (rule?.[2] ?? '').matchAll(/([\w-]+):\s*([^;]+);/g)) {
    if (name && value) result[name] = value.trim();
  }
  return result;
}

export function focusRules(css: string): FocusRules {
  const light = declarations(css, /^\s*\.a11y-focus:focus-visible,/);
  const dark = declarations(css, /^\s*\.dark \.a11y-focus:focus-visible,/);
  const hover = declarations(css, /^\s*\.a11y-focus:hover\s*$/);
  const need = (value: string | undefined, what: string) => {
    if (!value) throw new Error(`focus rule is missing ${what}`);
    return value;
  };
  return {
    style: need(light['outline-style'], 'outline-style'),
    width: need(light['outline-width'], 'outline-width'),
    offset: need(light['outline-offset'], 'outline-offset'),
    colour: {
      light: need(light['outline-color'], 'outline-color'),
      dark: need(dark['outline-color'], 'dark outline-color'),
    },
    hover: {
      width: need(hover['outline-width'], 'hover outline-width'),
      offset: need(hover['outline-offset'], 'hover outline-offset'),
    },
  };
}
