/**
 * The models table's rules as plain functions (no React), so they are easy to
 * read and test (tests/unit/variants-table.test.ts).
 */
import type { ProductVariant } from "@/api/useProductVariants";
import { compareSpec } from "../specSort";

// A variant counts as "priced" only when Price is present and a positive
// number. Shared by the row (which button to show) and the table (sort order)
// so both agree on what "has a price" means.
export function variantPrice(variant: ProductVariant): number | null {
  const raw = variant.specs["Price"];
  const parsed = raw ? parseFloat(raw) : NaN;
  return !isNaN(parsed) && parsed > 0 ? parsed : null;
}

/** 12.5 -> "£12.50" */
export const formatPrice = (n: number) => `£${n.toFixed(2)}`;

export type SortDir = "asc" | "desc";

/**
 * Priced variants always float to the top, regardless of the active column
 * or sort direction; the column sort only orders rows within each group.
 * Returns a new list (the one given is not changed).
 */
export function sortVariants(variants: ProductVariant[], sortKey: string, sortDir: SortDir): ProductVariant[] {
  return [...variants].sort((a, b) => {
    const ap = variantPrice(a) !== null;
    const bp = variantPrice(b) !== null;
    if (ap !== bp) return ap ? -1 : 1;
    const cmp = compareSpec(a.specs[sortKey] ?? "", b.specs[sortKey] ?? "");
    return sortDir === "asc" ? cmp : -cmp;
  });
}

/**
 * Which rows are visible on this page. Filtering can shrink the list below
 * the current page; the page is clamped so the table never shows an empty page.
 */
export function pageWindow(total: number, page: number, rowsPerPage: number) {
  const lastPage = Math.max(0, Math.ceil(total / rowsPerPage) - 1);
  const currentPage = Math.min(page, lastPage);
  const start = currentPage * rowsPerPage;
  return { currentPage, start, end: start + rowsPerPage };
}
