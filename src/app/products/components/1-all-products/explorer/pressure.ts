/**
 * The pressure finder's numbers and rules (no React), so they can be tested
 * (tests/unit/products-explorer.test.ts).
 */

/** One category tile on /products, built in products/page.tsx. */
export type ExplorerCategory = {
  id: string;
  label: string;
  href: string;
  description: string;
  maxPsi: number;
  tag?: string;
  image: string;
  shots: string[];
  series: { label: string; href: string; maxPsi: number | null; models: number; minPrice: number | null }[];
};

/** Pressure stops on the scale. */
export const STOPS = [6000, 20000, 60000, 100000, 150000];

/** 60000 -> "60,000" */
export const fmt = (n: number) => n.toLocaleString("en-GB");

/** psi -> bar for UK/EU buyers (1 psi = 0.0689476 bar), written like fmt. */
export const bar = (psi: number) => fmt(Math.round(psi * 0.0689476));

/** Mosaic: the first category is the large feature tile (2 × 2 on desktop). */
export const SPAN = (i: number) => (i === 0 ? { lg: "span 2 / span 2" } : {});

/** Does a category stay lit for the chosen pressure? (No pressure chosen = all lit.) */
export const ratedFor = (c: ExplorerCategory, psi: number | null) => psi === null || c.maxPsi >= psi;

/** How far along the scale the blue fill goes, in percent. */
export const sliderFill = (psi: number | null) => (psi === null ? 100 : (STOPS.indexOf(psi) / (STOPS.length - 1)) * 100);

/** "1 category is" / "3 categories are" */
export const categoriesAre = (count: number) => (count === 1 ? "category is" : "categories are");
