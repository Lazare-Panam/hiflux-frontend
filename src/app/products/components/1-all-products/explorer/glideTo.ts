/**
 * Smoothly scrolls the page to a point (about 0.6 s), re-measuring the target
 * every frame so the page never stops short or jumps at the end. Then, for
 * another 0.6 s, keeps the page there if something above shifts (late fonts
 * or images), unless the visitor scrolls themselves.
 *
 * Used by the pressure finder to bring the matching categories into view.
 */
export function glideTo(target: () => number) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const from = window.scrollY;
  // The glide itself always runs (trackpad momentum from reaching the panel
  // would otherwise cancel it); only the short correction after landing
  // gives way if the visitor scrolls themselves.
  let cancelled = false;
  const cancel = () => { cancelled = true; };
  let t0 = -1;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    if (t0 < 0) t0 = now;
    const p = reduce ? 1 : Math.min(1, (now - t0) / 600);
    window.scrollTo({ top: from + (target() - from) * ease(p), behavior: "instant" as ScrollBehavior });
    if (p < 1) requestAnimationFrame(step);
    else settle(now);
  };
  const done = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
  };
  const settle = (start: number) => {
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true });
    const fix = (now: number) => {
      if (cancelled) return done();
      const d = target() - window.scrollY;
      if (Math.abs(d) > 2) window.scrollTo({ top: target(), behavior: "instant" as ScrollBehavior });
      if (now - start < 600) requestAnimationFrame(fix);
      else done();
    };
    requestAnimationFrame(fix);
  };
  requestAnimationFrame(step);
}
