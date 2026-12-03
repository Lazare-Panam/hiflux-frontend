import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { getCatalog } from "@/api/useProductCatalog";
import { CATEGORIES } from "./data/categories";
import { CATALOGUE_SHOTS } from "./data/catalogueShots";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, CONTENT_MAX, LINE, PANEL_BLUE, RADIUS, SectionTitle, sectionFont } from "@/app/Landing/ui";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ManageSearchOutlinedIcon from "@mui/icons-material/ManageSearchOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ProductsExplorer, { type ExplorerCategory } from "./components/ProductsExplorer";
import ProductsFaq from "./components/ProductsFaq";
import InsideHiflux, { type Cutaway } from "./components/InsideHiflux";
import MadeByHiflux from "./components/MadeByHiflux";

const RESOURCES = [
  { title: "E-catalogue", text: "Specifications, pressure ratings and part numbers for the full HIFLUX range.", cta: "Download PDF", href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf", external: true, Icon: MenuBookOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/feature/product-display-wide.jpg", fit: "cover" },
  { title: "Product index", text: "Every HIFLUX model in one searchable list, by part number.", cta: "Search models", href: "/product-index", Icon: ManageSearchOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/feature/regulator-valve-group.jpg", fit: "cover" },
  { title: "Certifications", text: "ISO 9001, 14001 and 45001, and KS certification for hydrogen refuelling valves.", cta: "View certificates", href: "/certifications", Icon: VerifiedOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/ks-q-iso-9001-certificate.webp", fit: "cover", certs: ["https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/ks-i-iso-14001-certificate.webp", "https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/ks-q-iso-9001-certificate.webp", "https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/iso-45001-certificate.webp"] },
  { title: "Technical guides", text: "Guides on cone and thread fittings, check valves and regulators, plus company news.", cta: "Read the guides", href: "/news", Icon: SchoolOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/feature/pressure-gauge-closeup.jpg", fit: "cover" },
];

// "Inside HIFLUX valves": cutaway drawings from the HIFLUX e-catalogue.
const CUT = "https://pblol2.blob.core.windows.net/hiflux/Products/02-cutaways-and-diagrams";
const CUTAWAYS: Cutaway[] = [
  { title: "Needle valve", photo: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/products/high-pressure-valves/104-7de9e46cd5a07d140dacda1419cebf2c_VBZgANwM_7824749ddabea84db4d961ae688518656bab1422.jpg", text: "Turning the handle drives the stem into the seat to throttle or shut off flow.", ratio: 1033 / 1289, parts: ["Valve handle", "Stem", "Anti-loosening device", "Valve mounting hole", "Leak-proof packing", "Valve body", "Connections"], marks: [[18, 14, -1], [49, 31, 1], [66, 47, 1], [31, 58, -1], [45, 70, -1], [29, 76, -1], [84, 75, 1]], cols: [-6, 106], cta: "View needle valves", img: `${CUT}/needle-valve-cutaway.webp`, href: "/products/high-pressure-valves/ndl-ultra-100k" },
  { title: "Safety head and rupture disc", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/safety-head-rupture-disc.webp", text: "The rupture disc sits sealed between body and connector, and bursts to vent the line if pressure passes its rating.", ratio: 950 / 337, parts: ["Inlet port", "Body", "Rupture disc", "Rupture support seal", "Connector", "Outlet port"], marks: [[12, 51, -1], [22, 82, -1], [35, 58, -1], [42, 66, 1], [70, 82, 1], [87, 51, -1]], cta: "View safety heads", img: `${CUT}/safety-head-cutaway.webp`, href: "/products/high-pressure-fittings/acc-ultra-150k?opt.Type=Safety%20Head" },
  { title: "Ball valve", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/ball-valve-3-way-lever.webp", text: "A quarter or half turn of the handle rotates the trunnion ball against its PEEK seats to open or close the line.", ratio: 1726 / 1055, parts: ["Body", "Connector", "Ball", "Stem", "Ball seat", "Seat carrier", "Bearing 1", "Bearing 2", "Washer", "Panel lock nut", "Lock nut", "Handle holder", "Handle", "Bottom connector", "Seat carrier guide", "Panel", "Belleville washers"], marks: [[20, 47, -1], [65, 68, 1], [35, 60, -1], [35, 28, -1], [31, 56, -1], [30, 65, -1], [31, 48, -1], [32, 72, -1], [32, 41, -1], [44, 36, 1], [56, 72, 1], [29, 23, -1], [94, 13, 1], [31, 93, -1], [45, 65, 1], [42, 42, 1], [42, 55, 1]], cols: [16, 72], cta: "View ball valves", img: `${CUT}/ball-valve-cutaway.webp`, href: "/products/high-pressure-valves/ball-med-20k" },
  { title: "Relief valve, factory set", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/relief-valve.webp", text: "Set at the factory to the pressure you specify, then sealed with a pressure tag.", ratio: 457 / 1734, parts: ["Cap", "Lock nut", "Spring cap", "Housing", "Body", "Spindle", "Plug", "Seat", "Adapter", "Spring", "Viton O-ring"], marks: [[18, 13, -1], [28, 22, -1], [43, 33, -1], [20, 54, -1], [13, 61, -1], [43, 66, -1], [43, 72, -1], [38, 78, -1], [29, 84, -1], [43, 39, 1], [51, 67, 1]], cols: [-10, 112], cta: "View factory set relief valves", img: `${CUT}/relief-valve-factory-set-cutaway.webp`, href: "/products/high-pressure-valves/saf-rel-factory-60k" },
  { title: "Relief valve, field adjustable", photo: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/products/high-pressure-valves/173-pro_rv_RV10FAS04_adjustable.jpg", text: "The socket set screw under the cap changes the spring load, so the relief pressure can be set on site.", ratio: 1178 / 1841, parts: ["Cap", "Socket set screw", "Nut", "Housing 1", "Spring guide 1", "Spring", "Spring guide 2", "Housing 2", "Seat gland", "STS seal", "O-ring", "Seal", "Stem guide", "Stem", "Seat", "O-ring"], marks: [[13, 11, -1], [22, 17, -1], [18, 23, -1], [4, 29, -1], [17, 35, -1], [19, 45, -1], [17, 62, -1], [5, 79, -1], [17, 91, -1], [80, 28, 1], [80, 33, 1], [80, 36, 1], [81, 44, 1], [78, 50, 1], [77, 67, 1], [86, 80, 1]], cols: [-6, 106], cta: "View field adjustable relief valves", img: `${CUT}/relief-valve-adjustable-cutaway.webp`, href: "/products/high-pressure-valves/spc-ctrl-75k?opt.Valve%20Type=Relief%20Valve%20-%20Field%20Adjustable" },
  { title: "Relief valve, proportional", photo: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/products/high-pressure-valves/171-pro_proportional_img.jpg", text: "Opens gradually as system pressure rises, so it suits high flow rates and sudden pressure rises.", ratio: 688 / 1590, parts: ["Cap", "STS nut", "Spring guide 1", "Housing", "Body", "Spring guide 2", "Stem", "Seat", "Stem guide", "Bottom connector"], marks: [[34, 13, -1], [39, 23, -1], [37, 32, -1], [23, 38, -1], [13, 48, -1], [43, 54, -1], [45, 60, -1], [45, 65, -1], [34, 71, -1], [38, 83, -1]], cols: [-10, 110], cta: "View proportional relief valves", img: `${CUT}/relief-valve-proportional-cutaway.webp`, href: "/products/high-pressure-valves/spc-ctrl-75k?opt.Valve%20Type=Relief%20Valve%20-%20Proportional" },
  { title: "Gas relief valve, proportional", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/relief-valve-type-2.webp", text: "A proportional relief valve for gas service, with a PEEK seat, set before shipment.", ratio: 689 / 2012, parts: ["Body", "Housing", "Spring guide", "Stem", "Seat", "Stem guide", "Bottom connector", "Cap", "Cover", "O-ring 1", "O-ring 2", "Spring", "Adjusting bolt", "Nut"], marks: [[4, 60, -1], [18, 45, -1], [32, 29, -1], [41, 64, -1], [39, 73, -1], [31, 77, -1], [35, 83, -1], [28, 10, -1], [26, 25, -1], [39, 67, -1], [27, 70, -1], [30, 53, -1], [40, 13, -1], [35, 18, -1]], cols: [-10, 110], cta: "View high pressure valves", img: `${CUT}/gas-relief-valve-cutaway.webp`, href: "/products/high-pressure-valves" },
  { title: "Air operated valve", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/air-operated-valves-group.webp", text: "Air pressure under the round plate works against the spring to move the stem, opening or closing the valve remotely.", ratio: 652 / 1324, parts: ["Spring", "Round plate", "Lower air pressurised part", "Stem connected to round plate", "Connections", "Valve body"], marks: [[51, 21, 1], [82, 41, 1], [76, 49, 1], [50, 69, 1], [83, 81, 1], [67, 89, 1]], cols: [-6, 106], cta: "View air operated valves", img: `${CUT}/air-operated-valve-cutaway.webp`, href: "/products/high-pressure-valves/aov-nc-60k" },
  { title: "Bleed valve", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/bleed-valve.webp", text: "Turning the tee handle lifts the stem off its seat to vent line pressure through the side port before a device is removed.", ratio: 562 / 1190, parts: ["Handle", "Back stop screw", "Stem", "Viton O-ring", "1/8\" NPT out port", "Screw", "In port"], marks: [[91, 10, 1], [87, 31, 1], [50, 38, 1], [57, 54, 1], [85, 59, 1], [79, 76, 1], [50, 86, 1]], cols: [-6, 106], cta: "View bleed valves", img: `${CUT}/bleed-valve-cutaway.webp`, href: "/products/high-pressure-valves/spc-ctrl-75k?opt.Valve%20Type=Bleed%20Valve" },
  { title: "High temperature valve", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/needle-valves-extended-bonnet-high-temperature.webp", text: "The finned radiator tube keeps the packing away from the hot zone, so the valve works up to 500°C.", ratio: 873 / 1372, parts: ["Handle", "Stem", "Leak-proof packing", "Fixing nut", "Radiator tube", "Anti-loosening device", "Valve fixing hole", "Connections (fittings)", "STS seal", "Valve body"], marks: [[12, 7, -1], [33, 15, -1], [30, 40, -1], [87, 40, 1], [87, 59, 1], [45, 73, -1], [21, 79, -1], [87, 86, 1], [30, 82, -1], [87, 95, 1]], cols: [-6, 106], cta: "View high temperature valves", img: `${CUT}/high-temperature-valve-cutaway.webp`, href: "/products/high-pressure-valves/spc-ctrl-75k?opt.Valve%20Type=High%20Temperature%20Valve" },
  { title: "Control valve", photo: "https://pblol2.blob.core.windows.net/hiflux/Products/01-hiflux-products/control-valve-with-positioner.webp", text: "The positioner sets the stem position from an electric signal, changing the orifice opening to control flow.", ratio: 807 / 1142, parts: ["Spring housing", "Spring", "Nut", "Connecting rod", "Support bar", "Positioner", "Stem seal gland", "Bracket", "Stem", "Valve body"], marks: [[53, 11, 1], [70, 14, 1], [93, 24, 1], [64, 41, 1], [79, 51, 1], [26, 54, -1], [64, 60, 1], [45, 66, -1], [64, 77, 1], [64, 94, 1]], cols: [-6, 106], cta: "View control valves", img: `${CUT}/control-valve-cutaway.webp`, href: "/products/high-pressure-valves/spc-ctrl-75k?opt.Valve%20Type=Control%20Valve" },
  { title: "Cone and thread connection", photo: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/products/high-pressure-fittings/280-pro_tc_img.jpg", text: "The gland screws into the fitting body and holds the tube in place, so the coned tube end seals metal to metal.", ratio: 960 / 640, parts: ["Gland thread", "Gland hex", "Tube", "Coned tube end"], marks: [[25, 83, -1], [72, 9, 1], [86, 47, 1], [16, 49, -1]], cta: "Read the cone and thread guide", img: `${CUT}/cone-and-thread-connection-cutaway.webp`, href: "/news/high-pressure-cone-and-thread-fittings-guide" },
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

      <MadeByHiflux />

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
              {r.certs ? (
                // The three ISO certificates, fanned out on a light panel
                <Box sx={{ position: "relative", height: 170, overflow: "hidden", bgcolor: "#e8eff7", borderBottom: `1px solid ${LINE}` }}>
                  {r.certs.map((c, i) => (
                    <Box key={c} sx={{ position: "absolute", top: 18, left: `calc(50% + ${(i - 1) * 62}px - 52px)`, width: 104, height: 145, transform: `rotate(${(i - 1) * 7}deg)`, zIndex: i === 1 ? 2 : 1, boxShadow: "0 6px 16px rgba(0,40,80,0.18)", bgcolor: "#fff" }}>
                      <Image src={c} alt="" fill quality={90} sizes="160px" style={{ objectFit: "cover", objectPosition: "top" }} />
                    </Box>
                  ))}
                </Box>
              ) : (
                <Box sx={{ position: "relative", height: 170, bgcolor: "#fff", borderBottom: `1px solid ${LINE}` }}>
                  <Image src={r.img} alt="" fill quality={90} sizes="(max-width: 600px) 100vw, 25vw" style={{ objectFit: r.fit as "cover" | "contain", padding: r.fit === "contain" ? 14 : 0 }} />
                </Box>
              )}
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
