// Photo grid layout for the "Applications & Industries" section
// (IndustriesStrip), worked out from how many industries there are, so the
// section suits any category: 2 for regulators, 5 for valves, and so on.
//
// Wide screens (lg):
//   1      one wide photo
//   2      two side by side
//   3      one large photo + two stacked beside it
//   4      2 x 2
//   5      one large photo + a 2 x 2 block beside it
//   6+     rows of three
// Tablets (sm): two columns; with an odd number the first photo spans the
// full width so the rows come out even. Phones: one at a time (swipe).

export type IndustryLayout = {
  /** grid-template-columns per breakpoint. */
  columns: { xs: string; sm: string; lg: string };
  /** Row height from md up (px). */
  rowHeight: number;
  /** How the first photo spans, or null when every photo is the same size. */
  first: { gridColumn?: { sm?: string; lg?: string }; gridRow?: { lg: string } } | null;
  /** True when the first photo is shown larger on wide screens (bigger label). */
  featureFirst: boolean;
};

export function industryLayout(count: number): IndustryLayout {
  const n = Math.max(1, count);
  const featureFirst = n === 3 || n === 5;
  const lg =
    n === 1 ? "1fr"
    : n === 2 ? "repeat(2, 1fr)"
    : n === 3 ? "1.4fr 1fr"
    : n === 4 ? "repeat(2, 1fr)"
    : n === 5 ? "1.4fr 1fr 1fr"
    : "repeat(3, 1fr)";
  const sm = n === 1 ? "1fr" : "repeat(2, 1fr)";
  // Odd counts above one: the first photo takes the full tablet row.
  const spanTablet = n > 1 && n % 2 === 1;
  const first =
    featureFirst ? { gridColumn: { sm: "span 2", lg: "auto" }, gridRow: { lg: "span 2" } }
    : spanTablet ? { gridColumn: { sm: "span 2", lg: "auto" } }
    : null;
  return {
    columns: { xs: "1fr", sm, lg },
    // Fewer, larger photos get a little more height.
    rowHeight: n <= 2 ? 340 : 280,
    first,
    featureFirst,
  };
}
