import { useCallback, useEffect, useState, type RefObject } from "react";

/** Distance from one card to the next: card width plus the row's gap. */
function stepOf(row: HTMLElement) {
  const card = row.firstElementChild as HTMLElement | null;
  return card ? card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0") : 0;
}

/**
 * For a sideways-scrolling row of cards (phones). Tracks which card is in
 * view, lets dots jump to a card, and slides on by one card every `every` ms
 * (back to the start after the last). Sliding only runs while the row
 * overflows and is on screen; a touch pauses it for a while, and it is off
 * for visitors who ask for reduced motion.
 */
export function useCardSlider(ref: RefObject<HTMLElement | null>, every = 3500) {
  const [shown, setShown] = useState(0);

  const goTo = useCallback((i: number) => {
    const row = ref.current;
    if (row) row.scrollTo({ left: i * stepOf(row), behavior: "smooth" });
  }, [ref]);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;

    const onScroll = () => {
      const step = stepOf(row);
      if (step) setShown(Math.round(row.scrollLeft / step));
    };
    row.addEventListener("scroll", onScroll, { passive: true });

    let visible = false;
    let pausedUntil = 0;
    const pause = () => { pausedUntil = Date.now() + every * 2; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.5 });
    observer.observe(row);
    row.addEventListener("pointerdown", pause);
    row.addEventListener("touchstart", pause, { passive: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = reduced ? undefined : window.setInterval(() => {
      if (!visible || Date.now() < pausedUntil || row.scrollWidth <= row.clientWidth + 1) return;
      const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + stepOf(row), behavior: "smooth" });
    }, every);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      row.removeEventListener("scroll", onScroll);
      row.removeEventListener("pointerdown", pause);
      row.removeEventListener("touchstart", pause);
    };
  }, [ref, every]);

  return { shown, goTo };
}
