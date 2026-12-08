/**
 * The "All models" page's filter rules as plain functions (no React), so they
 * are easy to read and test (tests/unit/variants-browser.test.ts).
 */
import type { ProductVariant } from "@/api/useProductVariants";

/** Which models are ticked in the sidebar, per spec: { "Tube Size": ['1/4"', '3/8"'] }. */
export type ActiveFilters = Record<string, string[]>;

/** Every spec name any model has, in first-seen order (these become the table columns). */
export function specKeysOf(variants: ProductVariant[]): string[] {
  const keys = new Set<string>();
  variants.forEach((v) => Object.keys(v.specs).forEach((k) => keys.add(k)));
  return Array.from(keys);
}

/** Every value each spec takes, for the sidebar's tick boxes. */
export function filterOptionsOf(variants: ProductVariant[], keys: string[]): Record<string, string[]> {
  if (!variants.length) return {};
  const opts: Record<string, Set<string>> = {};
  keys.forEach((key) => {
    opts[key] = new Set();
  });
  variants.forEach((v) => {
    Object.entries(v.specs).forEach(([k, val]) => opts[k]?.add(val));
  });
  return Object.fromEntries(Object.entries(opts).map(([k, s]) => [k, Array.from(s)]));
}

/**
 * The models to show: the SKU contains the search text (any case), and for
 * each spec with ticks, the model has one of the ticked values.
 */
export function filterVariants(variants: ProductVariant[], query: string, activeFilters: ActiveFilters): ProductVariant[] {
  const q = query.trim().toLowerCase();
  return variants.filter(
    (v) =>
      (!q || (v.specs["SKU"] ?? v.id).toLowerCase().includes(q)) &&
      Object.entries(activeFilters).every(([key, vals]) => vals.length === 0 || vals.includes(v.specs[key])),
  );
}
