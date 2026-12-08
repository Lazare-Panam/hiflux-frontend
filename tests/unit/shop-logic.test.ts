import { describe, it, expect } from "vitest";
import { tidySpec, fmtPrice, hrefOf, specLine, SORTS, LABEL_SHORT, type ShopItem } from "@/app/shop/components/shopData";
import { categoryFacets, seriesFacets, filterItems, type ShopFilters } from "@/app/shop/components/shopFilters";

const item = (o: Partial<ShopItem>): ShopItem => ({
  id: "x", part: "P-1", urlId: "P-1", price: 10, category: "valves", categoryLabel: "High Pressure Valves",
  series: "nv", seriesName: "Needle Valves", image: "", specs: [], ...o,
});

const ITEMS: ShopItem[] = [
  item({ id: "1", part: "NV-10", price: 50, series: "nv", specs: [["Pressure", "15000psi"], ["Size", "1/4\""]] }),
  item({ id: "2", part: "NV-2", price: null, series: "nv" }),
  item({ id: "3", part: "BV-1", price: 20, series: "bv", seriesName: "Ball Valves" }),
  item({ id: "4", part: "F-1", price: 5, category: "fittings", categoryLabel: "Fittings", series: "ff", seriesName: "Fittings" }),
];
const NONE: ShopFilters = { cat: "all", series: "all", query: "", sort: "relevance", pricedOnly: false };
const ids = (xs: ShopItem[]) => xs.map((x) => x.id);

describe("shop helpers", () => {
  it("tidySpec writes psi ratings the same way", () => {
    expect(tidySpec("15000psi")).toBe("15,000 psi");
    expect(tidySpec("60000 PSI")).toBe("60,000 psi");
    expect(tidySpec("316 SS")).toBe("316 SS");
  });

  it("fmtPrice shows pounds with two decimals", () => {
    expect(fmtPrice(1234.5)).toBe("£1,234.50");
    expect(fmtPrice(0)).toBe("£0.00");
  });

  it("hrefOf builds the model page link and encodes the id", () => {
    expect(hrefOf(item({ urlId: "A/B 1" }))).toBe("/products/valves/nv/variants/A%2FB%201");
  });

  it("specLine joins the first specs", () => {
    expect(specLine(ITEMS[0])).toBe('15,000 psi · 1/4"');
    expect(specLine(ITEMS[0], 1)).toBe("15,000 psi");
  });

  it("LABEL_SHORT drops the High Pressure prefix", () => {
    expect(LABEL_SHORT("High Pressure Valves")).toBe("Valves");
    expect(LABEL_SHORT("High-Pressure Fittings")).toBe("Fittings");
    expect(LABEL_SHORT("Tubing")).toBe("Tubing");
  });
});

describe("facets", () => {
  it("counts parts per category in first-seen order", () => {
    expect(categoryFacets(ITEMS)).toEqual([
      { id: "valves", label: "High Pressure Valves", count: 3 },
      { id: "fittings", label: "Fittings", count: 1 },
    ]);
  });

  it("counts series inside one category, none for 'all'", () => {
    expect(seriesFacets(ITEMS, "valves")).toEqual([
      { id: "nv", label: "Needle Valves", count: 2 },
      { id: "bv", label: "Ball Valves", count: 1 },
    ]);
    expect(seriesFacets(ITEMS, "all")).toEqual([]);
  });
});

describe("filterItems", () => {
  it("returns everything with no filters, in original order", () => {
    expect(ids(filterItems(ITEMS, NONE))).toEqual(["1", "2", "3", "4"]);
  });

  it("filters by category and series", () => {
    expect(ids(filterItems(ITEMS, { ...NONE, cat: "fittings" }))).toEqual(["4"]);
    expect(ids(filterItems(ITEMS, { ...NONE, cat: "valves", series: "bv" }))).toEqual(["3"]);
  });

  it("hides unpriced parts when asked", () => {
    expect(ids(filterItems(ITEMS, { ...NONE, pricedOnly: true }))).toEqual(["1", "3", "4"]);
  });

  it("searches part number, series name and spec values, ignoring case and spaces", () => {
    expect(ids(filterItems(ITEMS, { ...NONE, query: "  bv-1 " }))).toEqual(["3"]);
    expect(ids(filterItems(ITEMS, { ...NONE, query: "ball" }))).toEqual(["3"]);
    expect(ids(filterItems(ITEMS, { ...NONE, query: "15000" }))).toEqual(["1"]);
  });

  it("sorts by price with unpriced parts last both ways", () => {
    expect(ids(filterItems(ITEMS, { ...NONE, sort: "price-asc" }))).toEqual(["4", "3", "1", "2"]);
    expect(ids(filterItems(ITEMS, { ...NONE, sort: "price-desc" }))).toEqual(["1", "3", "4", "2"]);
  });

  it("sorts part numbers naturally (NV-2 before NV-10)", () => {
    expect(ids(filterItems(ITEMS, { ...NONE, sort: "sku" }))).toEqual(["3", "4", "2", "1"]);
  });

  it("does not change the list it was given", () => {
    const copy = [...ITEMS];
    filterItems(ITEMS, { ...NONE, sort: "sku" });
    expect(ITEMS).toEqual(copy);
  });

  it("has a label for every sort option", () => {
    for (const s of Object.values(SORTS)) expect(s.label).toBeTruthy();
  });
});
