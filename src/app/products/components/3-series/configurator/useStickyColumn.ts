"use client";

import { useEffect, useState } from "react";
import { HEADER_HEIGHT } from "@/app/Common/Navbar/constants";

/** Breathing room kept under the header and above the window's bottom edge. */
const GAP = 20;

/**
 * Keeps the shorter of two side-by-side columns from leaving an empty gap.
 * Returns [ref callback, sx] for each column (position: sticky, with a computed `top`):
 * - a column shorter than the window pins just under the header;
 * - a taller one scrolls normally until its bottom reaches the window's
 *   bottom, then stays put while the other column carries on.
 * The longer column fills its row, so sticky never moves it. Rechecks when the
 * column's content changes (another tab) or the window is resized.
 */
export function useStickyColumn<T extends HTMLElement>() {
  // A callback ref (state), so the effect runs once the column is on the page (after loading)
  const [el, attach] = useState<T | null>(null);
  const [top, setTop] = useState(HEADER_HEIGHT + GAP);

  useEffect(() => {
    if (!el) return;
    const update = () => setTop(Math.min(HEADER_HEIGHT + GAP, window.innerHeight - el.offsetHeight - GAP));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [el]);

  return [attach, { position: { md: "sticky" }, top: { md: top }, alignSelf: "start" }] as const;
}
