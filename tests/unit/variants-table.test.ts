import { describe, it, expect } from "vitest";
import type { ProductVariant } from "@/api/useProductVariants";
import { variantPrice, formatPrice, sortVariants, pageWindow } from "@/app/products/components/4-all-models/table/tableLogic";
import { metaDescription } from "@/app/products/components/3-series/seriesMetadata";
import { categoryLabel, humanizeCategory } from "@/app/products/data/categories";

const v = (id: string, specs: Record<string, string>) => ({ id, specs }) as ProductVariant;

describe("models table", () => {
  it("variantPrice only counts real positive prices", () => {
    expect(variantPrice(v("a", { Price: "10" }))).toBe(10);
    expect(variantPrice(v("a", { Price: "0" }))).toBeNull();
    expect(variantPrice(v("a", {}))).toBeNull();
  });

  it("formatPrice shows two decimals", () => {
    expect(formatPrice(12.5)).toBe("£12.50");
  });

  it("puts priced models first, both sort directions", () => {
    const list = [v("1", { Size: "1/2" }), v("2", { Size: "1/4", Price: "5" }), v("3", { Size: "3/8", Price: "5" })];
    expect(sortVariants(list, "Size", "asc").map((x) => x.id)[2]).toBe("1");
    expect(sortVariants(list, "Size", "desc").map((x) => x.id)[2]).toBe("1");
  });

  it("does not change the list it is given", () => {
    const list = [v("b", { Size: "2" }), v("a", { Size: "1" })];
    sortVariants(list, "Size", "asc");
    expect(list.map((x) => x.id)).toEqual(["b", "a"]);
  });

  it("pageWindow pulls the page back when filters shrink the list", () => {
    expect(pageWindow(100, 1, 25)).toEqual({ currentPage: 1, start: 25, end: 50 });
    expect(pageWindow(10, 3, 25)).toEqual({ currentPage: 0, start: 0, end: 25 });
    expect(pageWindow(0, 0, 25)).toEqual({ currentPage: 0, start: 0, end: 25 });
  });
});

describe("series page helpers", () => {
  it("metaDescription keeps short text and cuts long text at a word", () => {
    expect(metaDescription("Short.")).toBe("Short.");
    const long = "word ".repeat(60);
    const out = metaDescription(long);
    expect(out.length).toBeLessThanOrEqual(156);
    expect(out.endsWith("word…")).toBe(true);
  });

  it("categoryLabel uses the proper name, or words from the slug", () => {
    expect(categoryLabel("high-pressure-valves")).toBe("High Pressure Valves");
    expect(categoryLabel("lok-fittings-valves")).toBe("LOK Fittings & Valves");
    expect(humanizeCategory("some-new-thing")).toBe("Some New Thing");
  });
});
