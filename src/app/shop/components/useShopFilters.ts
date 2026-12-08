/**
 * All the "what is shown" logic of /shop in one hook: the picked category
 * and series, search text, sort, view, how many are shown, and the
 * resulting list of parts. ShopClient just draws what this returns.
 */
import { useMemo, useState } from "react";
import { PAGE, SORTS, type Facet, type ShopItem } from "./shopData";

export function useShopFilters(all: ShopItem[]) {
  const [cat, setCat] = useState("all");
  const [series, setSeries] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("relevance");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shown, setShown] = useState(PAGE);
  const [pricedOnly, setPricedOnly] = useState(false);

  // Categories and series that actually have priced models, in catalogue order.
  const cats = useMemo(() => {
    const m = new Map<string, Facet>();
    for (const it of all) {
      const c = m.get(it.category) ?? { id: it.category, label: it.categoryLabel, count: 0 };
      c.count++;
      m.set(it.category, c);
    }
    return [...m.values()];
  }, [all]);
  const seriesList = useMemo(() => {
    if (cat === "all") return [];
    const m = new Map<string, Facet>();
    for (const it of all.filter((x) => x.category === cat)) {
      const s = m.get(it.series) ?? { id: it.series, label: it.seriesName, count: 0 };
      s.count++;
      m.set(it.series, s);
    }
    return [...m.values()];
  }, [all, cat]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all
      .filter((v) => cat === "all" || v.category === cat)
      .filter((v) => series === "all" || v.series === series)
      .filter((v) => !pricedOnly || v.price !== null)
      .filter((v) => !q || `${v.part} ${v.seriesName} ${v.specs.map((x) => x[1]).join(" ")}`.toLowerCase().includes(q))
      .slice()
      .sort(SORTS[sort].fn);
  }, [all, cat, series, query, sort, pricedOnly]);
  const visible = items.slice(0, shown);
  const pickCat = (c: string) => {
    setCat(c);
    setSeries("all");
    setShown(PAGE);
  };
  const pickSeries = (s: string) => {
    setSeries(s);
    setShown(PAGE);
  };
  const catLabel = cats.find((c) => c.id === cat)?.label;
  const seriesLabel = seriesList.find((x) => x.id === series)?.label;

  // Typing a search or ticking "priced only" starts the list from the top again.
  const changeQuery = (q: string) => {
    setQuery(q);
    setShown(PAGE);
  };
  const changePricedOnly = (on: boolean) => {
    setPricedOnly(on);
    setShown(PAGE);
  };
  const showMore = () => setShown((n) => n + PAGE * 2);

  return {
    cat, series, query, sort, view, pricedOnly,
    cats, seriesList, items, visible, catLabel, seriesLabel,
    pickCat, pickSeries, changeQuery, changePricedOnly, showMore, setSort, setView,
  };
}
