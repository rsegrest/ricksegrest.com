import { useLayoutEffect, useRef } from "react";

/**
 * Torn-paper edges: clips an element to a polygon whose top and/or bottom edge is ragged.
 * Seeded from `seed`, so the same element tears the same way on every load (ported from the comps’ paper.js).
 * Recomputes when the element resizes, because the tear depth is expressed in pixels.
 */
export function useTorn<T extends HTMLElement>(seed: string, sides: ("top" | "bottom")[] = ["top"], amp = 10) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tear = () => {
      let s = [...seed].reduce((a, c) => a + c.charCodeAt(0) * 7, 13) % 2147483647 || 1;
      const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
      const steps = 46, H = el.offsetHeight || 100, a = Math.min((amp / H) * 100, 20);
      const edge = (y0: number, dir: number) => Array.from({ length: steps + 1 }, (_, i) => [(i / steps) * 100, y0 + dir * r() * a]);
      const top = sides.includes("top") ? edge(0, 1) : [[0, 0], [100, 0]];
      const bot = sides.includes("bottom") ? edge(100, -1).reverse() : [[100, 100], [0, 100]];
      el.style.clipPath = `polygon(${[...top, ...bot].map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")})`;
    };
    tear();
    const ro = new ResizeObserver(tear);
    ro.observe(el);
    return () => ro.disconnect();
  }, [seed, sides.join(","), amp]);
  return ref;
}
