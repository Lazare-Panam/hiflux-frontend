/**
 * All the "what is shown" logic of /shop in one hook: the picked category
 * and series, search text, sort, view, how many are shown, and the
 * resulting list of parts. ShopClient just draws what this returns.
 */
import { useMemo, useState } from "react";
import { PAGE, type ShopItem } from "./shopData";
import { categoryFacets, filterItems, seriesFacets } from "./shopFilters";

export function useShopFilters(all: ShopItem[]) {
  const [cat, setCat] = useState("all");
  const [series, setSeries] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("relevance");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shown, setShown] = useState(PAGE);
  const [pricedOnly, setPricedOnly] = useState(false);

  // Categories and series that actually have parts, in catalogue order.
  const cats = useMemo(() => categoryFacets(all), [all]);
  const seriesList = useMemo(() => seriesFacets(all, cat), [all, cat]);

  // The matching parts (rules in shopFilters.ts).
  const items = useMemo(
    () => filterItems(all, { cat, series, query, sort, pricedOnly }),
    [all, cat, series, query, sort, pricedOnly],
  );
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
