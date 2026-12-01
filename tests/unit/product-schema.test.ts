import { describe, it, expect } from "vitest";
import { seriesProductGroupLd, variantProductLd } from "@/app/seo/schema";

// Google flags any Product/ProductGroup without "offers", "review" or
// "aggregateRating" as a critical Search Console error ("Either offers, review,
// or aggregateRating should be specified"). Quote-only items have none of
// these, so the builders must emit nothing for them rather than a bare Product.
const series = {
  name: "Test Series",
  seriesUrl: "https://www.hiflux.uk.com/products/cat/test",
  seriesId: "test",
};
const variant = {
  name: "Test Model",
  sku: "T-1",
  specs: [] as [string, string][],
  skuUrl: "https://www.hiflux.uk.com/products/cat/test/variants/T-1",
  seriesUrl: series.seriesUrl,
  seriesId: "test",
  seriesName: "Test Series",
};

describe("product structured data", () => {
  it("series with no price emits no ProductGroup", () => {
    expect(seriesProductGroupLd({ ...series })).toBeNull();
    expect(seriesProductGroupLd({ ...series, minPrice: 0 })).toBeNull();
    expect(seriesProductGroupLd({ ...series, minPrice: null })).toBeNull();
  });

  it("priced series always carries an AggregateOffer", () => {
    const ld = seriesProductGroupLd({ ...series, minPrice: 12.5, maxPrice: 40, models: 3 });
    expect(ld?.["@type"]).toBe("ProductGroup");
    expect(ld?.offers).toMatchObject({ "@type": "AggregateOffer", lowPrice: 12.5, highPrice: 40 });
  });

  it("model with no price emits no Product", () => {
    expect(variantProductLd({ ...variant })).toBeNull();
    expect(variantProductLd({ ...variant, price: 0 })).toBeNull();
    expect(variantProductLd({ ...variant, price: Number.NaN })).toBeNull();
  });

  it("priced model always carries an Offer", () => {
    const ld = variantProductLd({ ...variant, price: 99.999 });
    expect(ld?.["@type"]).toBe("Product");
    expect(ld?.offers).toMatchObject({ "@type": "Offer", price: 100, priceCurrency: "GBP" });
  });
});
