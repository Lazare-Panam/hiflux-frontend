/**
 * The shop's filter rules as plain functions (no React), so they are easy to
 * read and to test. useShopFilters.ts calls these.
 */
import { SORTS, type Facet, type ShopItem } from "./shopData";

/** Categories that have parts, with how many each has, in catalogue order. */
export function categoryFacets(all: ShopItem[]): Facet[] {
  const m = new Map<string, Facet>();
  for (const it of all) {
    const c = m.get(it.category) ?? { id: it.category, label: it.categoryLabel, count: 0 };
    c.count++;
    m.set(it.category, c);
  }
  return [...m.values()];
}

/** Series inside one category (none when "all" categories are shown). */
export function seriesFacets(all: ShopItem[], cat: string): Facet[] {
  if (cat === "all") return [];
  const m = new Map<string, Facet>();
  for (const it of all.filter((x) => x.category === cat)) {
    const s = m.get(it.series) ?? { id: it.series, label: it.seriesName, count: 0 };
    s.count++;
    m.set(it.series, s);
  }
  return [...m.values()];
}

/** What the visitor has picked. "all" means no filter. */
export type ShopFilters = {
  cat: string;
  series: string;
  query: string;
  sort: string;
  pricedOnly: boolean;
};

/**
 * The parts to show: filtered by category, series, "priced only" and the
 * search text (part number, series name or any spec value), then sorted.
 */
export function filterItems(all: ShopItem[], { cat, series, query, sort, pricedOnly }: ShopFilters): ShopItem[] {
  const q = query.trim().toLowerCase();
  return all
    .filter((v) => cat === "all" || v.category === cat)
    .filter((v) => series === "all" || v.series === series)
    .filter((v) => !pricedOnly || v.price !== null)
    .filter((v) => !q || `${v.part} ${v.seriesName} ${v.specs.map((x) => x[1]).join(" ")}`.toLowerCase().includes(q))
    .slice()
    .sort(SORTS[sort].fn);
}
