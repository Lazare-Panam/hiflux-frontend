import type { Metadata } from "next";
import { Box } from "@mui/material";
import { sectionFont } from "@/app/Common/ui";
import { getCatalog } from "@/api/useProductCatalog";
import { CATEGORIES } from "./data/categories";
import { CATALOGUE_SHOTS } from "./data/catalogueShots";
import ProductsExplorer, { type ExplorerCategory } from "./components/1-all-products/ProductsExplorer";
import ProductsFaq from "./components/1-all-products/ProductsFaq";
import CutawayViewer from "./components/1-all-products/cutaway/CutawayViewer";
import ResourcesSection from "./components/1-all-products/ResourcesSection";
import { CUTAWAYS } from "./data/cutaways";
import MadeByHiflux from "./components/1-all-products/MadeByHiflux";


import { getSeriesSummaries } from "@/app/products/data/seriesSummary";

const TITLE = "High-Pressure Valves, Fittings, Tubing & Regulators | Hiflux UK";
const DESCRIPTION =
  "Browse HIFLUX high-pressure valves, fittings, tubing, unions, adapters and regulators by category. Certification copies on request; request a quote online.";
const URL = "https://www.hiflux.uk.com/products";

// Own canonical and social tags (previously inherited the homepage's).
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", siteName: "Hiflux UK", title: TITLE, description: DESCRIPTION, url: URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};




// Series lists come from the product API; cache the page for an hour (ISR).
export const revalidate = 3600;

// Series quick-link label: its tag ("Needle Valve"), or its own name when
// several series share a tag (the four "Adapter" series).
function chipLabel(p: { name: string; tag?: string }, all: { tag?: string }[]) {
  const shared = !p.tag || all.filter((x) => x.tag === p.tag).length > 1;
  return shared ? p.name.replace(/^High Pressure\s+/i, "") : p.tag!;
}

const NIPPLES = "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/high-pressure-nipples.webp";

export default async function ProductsPage() {
  const groups = await Promise.all(
    CATEGORIES.map(async (cat) => {
      const catalog = await getCatalog(cat.id).catch(() => null);
      const all = catalog?.products ?? [];
      // Hide series whose data isn't in the API yet (new categories fill in gradually).
      const summaries = await getSeriesSummaries(all);
      return { ...cat, products: all.filter((p) => summaries[p.id]?.hasDetail), models: summaries };
    }),
  );

  // Up to three distinct series photos per category, from the API.
  const shots = (g: (typeof groups)[number]) => {
    if (CATALOGUE_SHOTS[g.id]) return CATALOGUE_SHOTS[g.id];
    const imgs = g.products.map((p) => p.thumbnailImage).filter(Boolean);
    return imgs.length ? imgs : [g.image];
  };

  const explorer: ExplorerCategory[] = groups.map((g) => ({
    id: g.id,
    label: g.label,
    href: g.href,
    description: g.description,
    maxPsi: Number((g.facts?.[1] ?? "").replace(/[^0-9]/g, "")) || 0,
    tag: g.facts?.[1],
    // The banner shelf: one part per category. Long thin tube reads as a few
    // lines next to the valves, so tubing shows its compact nipples instead.
    image: g.id === "high-pressure-tubing" ? NIPPLES : (CATALOGUE_SHOTS[g.id]?.[0] ?? g.image),
    shots: shots(g),
    series: g.products.map((p) => ({
      label: chipLabel(p, g.products),
      href: `/products/${g.id}/${p.id}`,
      maxPsi: g.models[p.id]?.maxPsi ?? null,
      models: g.models[p.id]?.models ?? 0,
      minPrice: g.models[p.id]?.minPrice ?? null,
    })),
  }));

  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff", "& .MuiTypography-root": { textTransform: "none" } }}>
      <ProductsExplorer categories={explorer} />
      <CutawayViewer items={CUTAWAYS} />

      <MadeByHiflux />

      <ResourcesSection />

      <ProductsFaq />
    </Box>
  );
}
