/**
 * Shop data and small helpers, no layout: what a shop item looks like,
 * how prices/specs are written, the sort options and page size.
 */

/** One orderable model, built in shop/page.tsx from the API. */
export type ShopItem = {
  id: string;
  part: string;
  urlId: string;
  price: number | null;
  category: string;
  categoryLabel: string;
  series: string;
  seriesName: string;
  image: string;
  specs: [string, string][];
};

/** Thin grey lines between boxes. */
export const LINE = "rgba(15,40,70,0.1)";

// "15000psi" -> "15,000 psi" so every card shows ratings the same way.
export function tidySpec(value: string) {
  const m = value.match(/^(\d+)\s*psi$/i);
  return m ? `${Number(m[1]).toLocaleString("en-GB")} psi` : value;
}

/** 1234.5 -> "£1,234.50" */
export const fmtPrice = (p: number) =>
  `£${p.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Link to the model's own page. */
export const hrefOf = (it: ShopItem) => `/products/${it.category}/${it.series}/variants/${encodeURIComponent(it.urlId)}`;

/** First few specs on one line: "15,000 psi · 1/4\" · 316 SS". */
export const specLine = (it: ShopItem, n = 3) => it.specs.slice(0, n).map(([, v]) => tidySpec(v)).join(" · ");

/** The "Sort:" dropdown options. */
export const SORTS: Record<string, { label: string; fn: (a: ShopItem, b: ShopItem) => number }> = {
  relevance: { label: "Relevance", fn: () => 0 },
  "price-asc": { label: "Price: low to high", fn: (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity) },
  "price-desc": { label: "Price: high to low", fn: (a, b) => (b.price ?? -1) - (a.price ?? -1) },
  sku: { label: "Part number A–Z", fn: (a, b) => a.part.localeCompare(b.part, "en", { numeric: true }) },
};

/** How many parts are shown before "Show more parts". */
export const PAGE = 24;

/** "High Pressure Valves" -> "Valves" for the narrow sidebar and chips. */
export const LABEL_SHORT = (t: string) => t.replace(/^High Pressure /, "").replace(/^High-Pressure /, "");

/** A category or series with how many parts it has. */
export type Facet = { id: string; label: string; count: number };
