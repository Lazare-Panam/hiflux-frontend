import { describe, it, expect } from "vitest";
import type { ProductVariant } from "@/api/useProductVariants";
import { spread, columnLayout, ROW, type Cutaway } from "@/app/products/components/1-all-products/cutaway/cutawayLayout";
import { STOPS, bar, fmt, ratedFor, sliderFill, categoriesAre, type ExplorerCategory } from "@/app/products/components/1-all-products/explorer/pressure";
import { specKeysOf, filterOptionsOf, filterVariants } from "@/app/products/components/4-all-models/browserLogic";
import { CATEGORY_FAQS } from "@/app/products/data/categoryFaqs";

describe("cutaway label layout", () => {
  it("keeps labels at least ROW px apart", () => {
    const ys = spread([100, 105, 110], 600);
    expect(ys[1] - ys[0]).toBeGreaterThanOrEqual(ROW);
    expect(ys[2] - ys[1]).toBeGreaterThanOrEqual(ROW);
  });

  it("keeps labels inside the box", () => {
    const ys = spread([0, 590, 595], 600);
    expect(ys[0]).toBeGreaterThanOrEqual(ROW / 2);
    expect(ys[2]).toBeLessThanOrEqual(600 - ROW / 2);
  });

  it("lays out left and right columns separately", () => {
    const c = { marks: [[10, 50, -1], [90, 50, 1]] } as Cutaway;
    expect(columnLayout(c, 400)).toEqual({ 0: 200, 1: 200 });
  });
});

describe("pressure finder", () => {
  const cat = (maxPsi: number) => ({ maxPsi }) as ExplorerCategory;
  it("writes psi and bar the UK way", () => {
    expect(fmt(60000)).toBe("60,000");
    expect(bar(60000)).toBe("4,137");
  });
  it("lights categories rated at or above the pressure, all when none is chosen", () => {
    expect(ratedFor(cat(60000), 60000)).toBe(true);
    expect(ratedFor(cat(20000), 60000)).toBe(false);
    expect(ratedFor(cat(20000), null)).toBe(true);
  });
  it("fills the slider to the chosen stop", () => {
    expect(sliderFill(null)).toBe(100);
    expect(sliderFill(STOPS[0])).toBe(0);
    expect(sliderFill(STOPS[2])).toBe(50);
  });
  it("says category is / categories are", () => {
    expect(categoriesAre(1)).toBe("category is");
    expect(categoriesAre(3)).toBe("categories are");
  });
});

describe("all-models filters", () => {
  const v = (id: string, specs: Record<string, string>) => ({ id, specs }) as ProductVariant;
  const list = [
    v("1", { SKU: "NV-10", Size: "1/4", Seal: "PTFE" }),
    v("2", { SKU: "NV-20", Size: "3/8" }),
    v("3", { SKU: "BV-1", Size: "1/4", Seal: "PEEK" }),
  ];
  it("collects every spec name and value", () => {
    expect(specKeysOf(list)).toEqual(["SKU", "Size", "Seal"]);
    expect(filterOptionsOf(list, specKeysOf(list)).Size).toEqual(["1/4", "3/8"]);
    expect(filterOptionsOf([], [])).toEqual({});
  });
  it("searches SKUs ignoring case", () => {
    expect(filterVariants(list, " nv ", {}).map((x) => x.id)).toEqual(["1", "2"]);
  });
  it("needs one ticked value per spec, ignoring specs with no ticks", () => {
    expect(filterVariants(list, "", { Size: ["1/4"], Seal: [] }).map((x) => x.id)).toEqual(["1", "3"]);
    expect(filterVariants(list, "", { Size: ["1/4"], Seal: ["PEEK"] }).map((x) => x.id)).toEqual(["3"]);
  });
});

describe("category FAQs", () => {
  it("every FAQ has a title and questions with answers", () => {
    for (const faq of Object.values(CATEGORY_FAQS)) {
      expect(faq.title).toBeTruthy();
      expect(faq.items.length).toBeGreaterThan(0);
      for (const item of faq.items) expect(item.a).toBeTruthy();
    }
  });
});
