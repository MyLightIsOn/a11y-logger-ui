import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

export interface Measured {
  width: string;
  height: string;
  radius: string;
  fontSize: string;
  lineHeight: string;
  fontFamily: string;
}

const px = (value: string) => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? `${Math.round(n * 100) / 100}px` : value;
};

/**
 * Reports the real computed size, radius and type of the element the ref is attached to, once it
 * is on screen. The docs tables use this so their numbers come from the rendered component and
 * cannot drift from the code.
 */
export function useMeasure<T extends HTMLElement>(): [RefObject<T | null>, Measured | null] {
  const ref = useRef<T>(null);
  const [measured, setMeasured] = useState<Measured | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    setMeasured({
      width: px(`${rect.width}`),
      height: px(`${rect.height}`),
      radius: px(style.borderTopLeftRadius),
      fontSize: px(style.fontSize),
      lineHeight: px(style.lineHeight),
      fontFamily: style.fontFamily.split(',')[0]?.replace(/["']/g, '').trim() ?? '',
    });
  }, []);

  return [ref, measured];
}
