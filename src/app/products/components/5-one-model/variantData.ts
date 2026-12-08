/**
 * Rules for one model (SKU) page, as plain functions (no layout), so they are
 * easy to read and test (tests/unit/variant-data.test.ts).
 */
import type { ProductVariant } from "@/api/useProductVariants";

/** The fitting bodies series, and the series that holds their glands/collars/sleeves. */
export const FITTINGS_SERIES = "fit-ultra-150k";
export const ACCESSORY_SERIES = "acc-ultra-150k";

/** Specs not shown in the table (SKU is the heading; price has its own box). */
const HIDDEN_SPEC_KEYS = ["SKU", "Price"];

/** A model's part number: its SKU spec, or its id when it has none. */
export const skuOf = (v: ProductVariant) => v.specs["SKU"] ?? v.id;

/** Finds the model for a SKU in the link; exact match first. */
export const findVariant = (variants: ProductVariant[], sku: string) => variants.find((v) => skuOf(v) === sku);

/** Same, ignoring capitals: used to redirect AOV15CS02-S to aov15cs02-s. */
export const findVariantAnyCase = (variants: ProductVariant[], sku: string) =>
  variants.find((v) => skuOf(v).toLowerCase() === sku.toLowerCase());

/** The price as a number, or null when there is no real (positive) price. */
export function parsePrice(raw: string | undefined): number | null {
  const parsed = raw ? parseFloat(raw) : NaN;
  return !isNaN(parsed) && parsed > 0 ? parsed : null;
}

/** Spec rows for the table, without SKU and Price. */
export const displaySpecs = (specs: Record<string, string>) =>
  Object.entries(specs).filter(([key]) => !HIDDEN_SPEC_KEYS.includes(key));

/**
 * "Related" = same pressure class and tube size (then same class only), never
 * a different class: fitting components don't cross pressure classes.
 * Series with no shared class/size (e.g. LOK tube, where each size has its
 * own rating) show other models from the series instead of nothing.
 */
export function relatedModels(all: ProductVariant[], variant: ProductVariant, seriesName: string) {
  const rating = variant.specs["Pressure Rating"];
  const tube = variant.specs["Tube Size"];
  const score = (v: ProductVariant) =>
    (rating && v.specs["Pressure Rating"] === rating ? 2 : 0) + (tube && v.specs["Tube Size"] === tube ? 1 : 0);
  const sameClass = all
    .filter((v) => v.id !== variant.id && score(v) >= 2)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4);
  const related = sameClass.length ? sameClass : all.filter((v) => v.id !== variant.id).slice(0, 4);
  const heading = sameClass.length ? "Same pressure class and size" : `Other ${seriesName} models`;
  return { related, heading };
}

/**
 * A fitting body needs a matched accessory set of the same class and size
 * (gland + sleeve below 20,000 psi, gland + collar above).
 */
export const matchingAccessories = (accessories: ProductVariant[], rating: string, tube: string) =>
  accessories.filter(
    (a) =>
      a.specs["Pressure Rating"] === rating &&
      a.specs["Tube Size"] === tube &&
      ["Gland", "Collar", "Sleeve"].includes(a.specs["Type"] ?? ""),
  );
