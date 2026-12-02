import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { getCatalog } from "@/api/useProductCatalog";
import { CATEGORIES } from "./data/categories";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, CONTENT_MAX, LINE, PANEL_BLUE, RADIUS, SectionTitle, sectionFont } from "@/app/Landing/ui";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ManageSearchOutlinedIcon from "@mui/icons-material/ManageSearchOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ProductsExplorer, { type ExplorerCategory } from "./components/ProductsExplorer";
import ProductsFaq from "./components/ProductsFaq";
import InsideHiflux from "./components/InsideHiflux";

const RESOURCES = [
  { title: "E-catalogue", text: "Specifications, pressure ratings and part numbers for the full HIFLUX range.", cta: "Download PDF", href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf", external: true, Icon: MenuBookOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/Products/04-company/hiflux-product-display.webp", fit: "cover" },
  { title: "Product index", text: "Every HIFLUX model in one searchable list, by part number.", cta: "Search models", href: "/product-index", Icon: ManageSearchOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/needle-valves-group-2.webp", fit: "contain" },
  { title: "Certifications", text: "ISO 9001, 14001 and 45001, and KS certification for hydrogen refuelling valves.", cta: "View certificates", href: "/certifications", Icon: VerifiedOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/ks-q-iso-9001-certificate.webp", fit: "contain" },
  { title: "Cone and thread guide", text: "How high-pressure cone and thread connections work, and how to choose the right fitting.", cta: "Read the guide", href: "/news/high-pressure-cone-and-thread-fittings-guide", Icon: SchoolOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/Products/02-cutaways-and-diagrams/cone-and-thread-connection-cutaway-1.webp", fit: "contain" },
];

// "Inside HIFLUX valves": cutaway drawings from the HIFLUX e-catalogue.
const CUTAWAYS = [
  { title: "Needle valve", text: "Turning the handle drives the stem and needle into the seat to throttle or shut off flow.", ratio: 1466 / 1862, parts: ["Handle", "Stem", "Packing", "Needle and seat", "Cone and thread ports"], marks: [[86, 12, 1], [47, 26, -1], [49, 38, 1], [49, 84, -1], [90, 80, 1]], cta: "View high pressure valves", img: "https://pblol2.blob.core.windows.net/hiflux/Products/02-cutaways-and-diagrams/needle-valve-exploded-cutaway.webp", href: "/products/high-pressure-valves" },
  { title: "Relief valve, factory set", text: "The spring holds the poppet on its seat until line pressure reaches the factory set point.", ratio: 764 / 1810, parts: ["Cap", "Spring", "Poppet", "Seat", "Outlet port"], marks: [[45, 7, 1], [45, 40, -1], [45, 55, 1], [45, 64, -1], [78, 70, 1]], cta: "View high pressure valves", img: "https://pblol2.blob.core.windows.net/hiflux/Products/02-cutaways-and-diagrams/relief-valve-factory-set-cutaway.webp", href: "/products/high-pressure-valves" },
  { title: "Relief valve, adjustable", text: "The cap adjusts the spring load, so the relief pressure can be set on site.", ratio: 831 / 1293, parts: ["Adjusting cap", "Spring stack", "Stem", "Seat"], marks: [[25, 6, 1], [25, 45, -1], [25, 70, -1], [72, 64, 1]], cta: "View high pressure valves", img: "https://pblol2.blob.core.windows.net/hiflux/Products/02-cutaways-and-diagrams/relief-valve-cutaway-pair.webp", href: "/products/high-pressure-valves" },
  { title: "Cone and thread connection", text: "The gland screws into the fitting body and holds the tube in place, so the coned tube end seals metal to metal.", ratio: 960 / 640, parts: ["Gland thread", "Gland hex", "Tube", "Tube end"], marks: [[25, 17, -1], [72, 9, 1], [86, 47, 1], [16, 49, -1]], cta: "Read the cone and thread guide", img: "https://pblol2.blob.core.windows.net/hiflux/Products/02-cutaways-and-diagrams/cone-and-thread-connection-cutaway-2.webp", href: "/news/high-pressure-cone-and-thread-fittings-guide" },
];
import { getSeriesSummaries } from "./[id]/components/seriesSummary";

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



// Display photos per category, from the HIFLUX e-catalogue (clean, high
// resolution, one part each). Presentation only: series, models and prices
// still come from the product API. The first photo also stands in the banner.
const CAT = "https://pblol2.blob.core.windows.net/hiflux/Products";
const HP = `${CAT}/01-hiflux-products`;
const CATALOGUE_SHOTS: Record<string, string[]> = {
  "high-pressure-valves": [`${HP}/needle-valve-panel-type.webp`, `${HP}/ball-valve-2-way-lever.webp`, `${HP}/air-operated-valve-normally-closed.webp`],
  "high-pressure-fittings": [`${HP}/manifold-block-4-way.webp`, `${HP}/fitting-gland-closeup.webp`, `${HP}/fitting-accessories-set.webp`],
  "high-pressure-tubing": [`${HP}/high-pressure-tube.webp`, `${HP}/high-pressure-nipples.webp`, `${HP}/coning-tool-cutter.webp`],
  "union-adapters": [`${HP}/union-bulkhead.webp`, `${HP}/adapter-male-to-lok-female.webp`, `${HP}/adapter-1.webp`],
  "high-pressure-regulators": [`${HP}/regulator-4000.webp`, `${HP}/regulator-500.webp`, `${HP}/regulator-blue-handle.webp`],
  "lok-fittings-valves": [`${CAT}/05-lok-fluxlok-fittings-valves/lok-needle-valve-t-handle.webp`, `${CAT}/05-lok-fluxlok-fittings-valves/lok-ball-valve-1.webp`, `${CAT}/05-lok-fluxlok-fittings-valves/lok-union.webp`],
  "pressure-temp-flow": [`${HP}/pressure-gauges-a-type-pair.webp`, `${HP}/thermocouple-tip.webp`, `${HP}/pressure-gauges-j-type-pair.webp`],
};

// Series lists come from the product API; cache the page for an hour (ISR).
export const revalidate = 3600;

// Series quick-link label: its tag ("Needle Valve"), or its own name when
// several series share a tag (the four "Adapter" series).
function chipLabel(p: { name: string; tag?: string }, all: { tag?: string }[]) {
  const shared = !p.tag || all.filter((x) => x.tag === p.tag).length > 1;
  return shared ? p.name.replace(/^High Pressure\s+/i, "") : p.tag!;
}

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
    image: CATALOGUE_SHOTS[g.id]?.[0] ?? g.image,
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

      <InsideHiflux items={CUTAWAYS} />

      {/* Resources (Swagelok-style): everything an engineer needs besides the parts */}
      <Box component="section" sx={{ py: { xs: 6, md: 9 } }}>
        <SectionTitle>Resources for engineers</SectionTitle>
        <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 2, md: 2.5 } }}>
          {RESOURCES.map((r) => (
            <Box
              key={r.title}
              component="a"
              href={r.href}
              target={r.external ? "_blank" : undefined}
              rel={r.external ? "noopener noreferrer" : undefined}
              sx={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                border: `1px solid ${LINE}`,
                borderTop: `3px solid ${BLUE}`,
                borderRadius: RADIUS,
                textDecoration: "none",
                color: "text.primary",
                transition: "box-shadow 0.2s ease, background-color 0.2s ease",
                "&:hover": { bgcolor: PANEL_BLUE, boxShadow: "0 10px 24px rgba(0,83,155,0.1)" },
                "&:hover .go": { transform: "translateX(4px)" },
              }}
            >
              <Box sx={{ position: "relative", height: 170, bgcolor: "#fff", borderBottom: `1px solid ${LINE}` }}>
                <Image src={r.img} alt="" fill quality={90} sizes="(max-width: 600px) 100vw, 25vw" style={{ objectFit: r.fit as "cover" | "contain", padding: r.fit === "contain" ? 14 : 0 }} />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1, p: { xs: 2.5, md: 3 } }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <r.Icon sx={{ fontSize: 24, color: BLUE }} />
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.2rem", lineHeight: 1.2 }}>{r.title}</Typography>
                </Box>
                <Typography sx={{ color: "text.secondary", fontSize: "0.95rem", lineHeight: 1.55, flex: 1 }}>{r.text}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: BLUE, fontWeight: 600, fontSize: "0.95rem" }}>
                  {r.cta}
                  <ArrowForwardIcon className="go" sx={{ fontSize: 18, transition: "transform 0.2s ease" }} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <ProductsFaq />
    </Box>
  );
}
