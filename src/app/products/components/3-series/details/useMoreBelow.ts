import { useCallback, useEffect, useState, type RefObject } from "react";

/**
 * Whether a scrolling box has more content below (or, with axis "x", to the
 * right of) what is showing. Rechecks on
 * scroll, when the box or its children change size, and when `key` changes
 * (e.g. another tab is opened).
 */
export function useMoreBelow(ref: RefObject<HTMLElement | null>, key?: unknown, axis: "x" | "y" = "y"): boolean {
  const [more, setMore] = useState(false);
  const check = useCallback(() => {
    const el = ref.current;
    if (!el) return setMore(false);
    const left = axis === "y" ? el.scrollHeight - el.scrollTop - el.clientHeight : el.scrollWidth - el.scrollLeft - el.clientWidth;
    setMore(left > 24);
  }, [ref, axis]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    check();
    el.addEventListener("scroll", check, { passive: true });
    const ro = new ResizeObserver(check);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => {
      el.removeEventListener("scroll", check);
      ro.disconnect();
    };
  }, [ref, check]);

  // Another tab opened: the observed panels already report their new sizes, but recheck at once.
  useEffect(check, [check, key]);

  return more;
}
