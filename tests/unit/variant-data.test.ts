import { describe, it, expect } from "vitest";
import type { ProductVariant } from "@/api/useProductVariants";
import {
  parsePrice,
  displaySpecs,
  findVariant,
  findVariantAnyCase,
  relatedModels,
  matchingAccessories,
} from "@/app/products/components/5-one-model/variantData";
import { buildVariantSeo } from "@/app/products/components/5-one-model/variantSeo";

const v = (id: string, specs: Record<string, string>) => ({ id, specs }) as ProductVariant;

describe("parsePrice", () => {
  it("accepts a positive number only", () => {
    expect(parsePrice("12.50")).toBe(12.5);
    expect(parsePrice("0")).toBeNull();
    expect(parsePrice("")).toBeNull();
    expect(parsePrice(undefined)).toBeNull();
    expect(parsePrice("POA")).toBeNull();
  });
});

describe("displaySpecs", () => {
  it("hides SKU and Price", () => {
    expect(displaySpecs({ SKU: "A", Price: "1", Size: "1/4" })).toEqual([["Size", "1/4"]]);
  });
});

describe("finding the model", () => {
  const all = [v("1", { SKU: "aov15cs02-s" }), v("2", {})];
  it("matches SKU exactly, or the id when there is no SKU", () => {
    expect(findVariant(all, "aov15cs02-s")?.id).toBe("1");
    expect(findVariant(all, "2")?.id).toBe("2");
    expect(findVariant(all, "AOV15CS02-S")).toBeUndefined();
  });
  it("can match ignoring capitals (for the redirect)", () => {
    expect(findVariantAnyCase(all, "AOV15CS02-S")?.id).toBe("1");
  });
});

describe("relatedModels", () => {
  const me = v("me", { "Pressure Rating": "60k", "Tube Size": "1/4" });
  it("prefers same class and size, then same class, never another class", () => {
    const all = [me, v("a", { "Pressure Rating": "60k" }), v("b", { "Pressure Rating": "60k", "Tube Size": "1/4" }), v("c", { "Pressure Rating": "20k", "Tube Size": "1/4" })];
    const r = relatedModels(all, me, "Fittings");
    expect(r.related.map((x) => x.id)).toEqual(["b", "a"]);
    expect(r.heading).toBe("Same pressure class and size");
  });
  it("falls back to other models in the series", () => {
    const all = [me, v("x", { "Pressure Rating": "20k" })];
    const r = relatedModels(all, me, "LOK Tube");
    expect(r.related.map((x) => x.id)).toEqual(["x"]);
    expect(r.heading).toBe("Other LOK Tube models");
  });
});

describe("matchingAccessories", () => {
  it("keeps glands, collars and sleeves of the same class and size", () => {
    const acc = [
      v("g", { "Pressure Rating": "60k", "Tube Size": "1/4", Type: "Gland" }),
      v("w", { "Pressure Rating": "60k", "Tube Size": "1/4", Type: "Wrench" }),
      v("c", { "Pressure Rating": "20k", "Tube Size": "1/4", Type: "Collar" }),
    ];
    expect(matchingAccessories(acc, "60k", "1/4").map((x) => x.id)).toEqual(["g"]);
  });
});

describe("buildVariantSeo", () => {
  it("drops the pressure class from the type and adds the brand", () => {
    const s = buildVariantSeo("ndl", "NV1", "High Pressure Needle Valve - Ultra High Pressure", { "Tube Size": '1/4"', "Pressure Rating": "100,000 psi" });
    expect(s.productType).toBe("High Pressure Needle Valve");
    expect(s.title.startsWith("HIFLUX NV1 High Pressure Needle Valve")).toBe(true);
    expect(s.title.length).toBeLessThanOrEqual(60 + " | Hiflux UK".length);
  });
  it("keeps names like 'BPR - Back Pressure Regulator'", () => {
    expect(buildVariantSeo("bpr", "B1", "BPR - Back Pressure Regulator", {}).productType).toBe("BPR - Back Pressure Regulator");
  });
  it("writes the ball valve 180 finish as the high-temp version", () => {
    const s = buildVariantSeo("ball-med-20k", "BV1", "Ball Valve", { Finish: "180" });
    expect(s.h1).toContain("180°C Version");
    expect(s.description).toContain("180°C high-temp version");
  });
  it("never puts the price in the description", () => {
    const s = buildVariantSeo("x", "S1", "Check Valve", { Price: "99.00" });
    expect(s.description).not.toContain("99");
    expect(s.description).toMatch(/Order online/);
  });
});
