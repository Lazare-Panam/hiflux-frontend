import { Box, Typography } from "@mui/material";
import Wide from "../../components/sections/Wide";
import type { ProductCatalog } from "@/api/useProductCatalog";
import { GREY_BG, sectionFont } from "@/app/Landing/ui";
import { getCategoryEditorial } from "../../data/editorial";
import { EditorialBlocks } from "../../components/ProductEditorial";
import { BANNER_SHOTS, CATALOGUE_SHOTS } from "../../data/catalogueShots";
import { downloadsFor } from "../../data/downloads";
import SplitHero from "../../components/sections/SplitHero";
import SectionHeader from "../../components/sections/SectionHeader";
import TypeIndex, { type TypeIndexItem } from "../../components/sections/TypeIndex";
import DownloadsSection from "../../components/sections/DownloadsSection";
import CertificationsStrip from "../../components/sections/CertificationsStrip";
import CategoryFaq from "../../components/sections/CategoryFaq";
import { VALVE_GUIDE } from "../../data/valveGuide";
import { copyFor } from "../../data/categoryCopy";
import { technicalFor } from "../../data/technical";
import IndustriesStrip from "../../components/sections/IndustriesStrip";
import PressureClasses from "../../components/sections/PressureClasses";
import BendRadius from "../../components/sections/BendRadius";
import SeriesGrid from "./SeriesGrid";
import { getCategoryCards } from "./categoryCards";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const psi = (n: number) => `${n.toLocaleString("en-GB")} psi`;

/**
 * Category page (new design), for choosing: split hero with figures, a
 * numbered index of types (each with its purpose), every series, connections,
 * applications, certificates, catalogues and FAQ. Detail for one type (how it
 * works, part numbers, torque) belongs on the series pages. Built from
 * the shared sections so other categories can switch over (NEW_DESIGN in page.tsx).
 */
export default async function CategoryView({ data, id }: { data: ProductCatalog; id: string }) {
  const editorial = getCategoryEditorial(id);
  const copy = copyFor(id);
  const built = await getCategoryCards(data, id);
  const { products, totalModels, maxPsi } = built;
  const cards = copy.types ? built.cards.map((c) => ({ ...c, type: copy.types?.[c.key] ?? c.type })) : built.cards;

  // One entry per type: a type with one series opens it; a type spread over
  // several (Safety Valve) opens the grid filtered to it.
  const types = [...new Set(cards.map((c) => c.type))];
  const typeItems: TypeIndexItem[] = types.map((t) => {
    const inType = cards.filter((c) => c.type === t);
    const top = Math.max(0, ...inType.map((c) => c.summary?.maxPsi ?? 0));
    const models = inType.reduce((n, c) => n + (c.summary?.models ?? 0), 0);
    const g = VALVE_GUIDE[id]?.find((x) => x.type === t);
    return {
      label: t,
      href: inType.length === 1 ? inType[0].href : `/products/${id}#${slug(t)}`,
      tagline: g?.tagline ?? copy.taglines?.[t],
      meta: [top ? `Up To ${psi(top)}` : "", models ? `${models.toLocaleString("en-GB")} Models` : ""].filter(Boolean),
    };
  });

  // The stored headings end in " | Hiflux UK" (a page-title habit); the logo
  // already says who we are, so the visible heading drops it.
  const title = (editorial?.bannerTitle ?? data.hero?.title ?? data.bannerTitle)?.replace(/\s*\|\s*Hiflux UK\s*$/i, "");
  const intro = data.hero?.subtitle ?? data.bannerSubtitle;
  const downloads = downloadsFor(id);
  const technical = technicalFor(id);

  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff", "& .MuiTypography-root": { textTransform: "none" } }}>
      <SplitHero
        crumbs={[{ label: "Products", href: "/products" }, { label: data.bannerTitle }]}
        eyebrow={data.hero?.overline ?? "HIFLUX High-Pressure Range"}
        title={title}
        text={intro}
        photos={BANNER_SHOTS[id] ?? CATALOGUE_SHOTS[id] ?? products.slice(0, 3).map((p) => p.thumbnailImage)}
        actions={[
          { label: "Browse All Series", href: "#products" },
          { label: "Request A Quote", href: "/contact" },
        ]}
        stats={[
          { value: String(types.length), label: copy.typesLabel },
          { value: totalModels.toLocaleString("en-GB"), label: "Models With Prices" },
          ...(maxPsi ? [{ value: maxPsi.toLocaleString("en-GB"), label: "Psi Maximum Rating" }] : []),
        ]}
        points={["Authorised UK Distributor", "ISO 9001 Certified Manufacturer", "Prices Shown Online"]}
      />

      <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
        <Wide>
          <SectionHeader eyebrow="Shop By Type" title={copy.question ?? `Which ${copy.noun} Do You Need?`} sub="Open a type to configure it, with prices for every model." />
          <TypeIndex items={typeItems} />
        </Wide>
      </Box>

      <Box component="section" id="products" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 8 }, scrollMarginTop: 110 }}>
        <Wide>
          <SectionHeader
            eyebrow="All Series"
            title="Choose A Series"
            sub={editorial?.above?.paragraphs[0]}
          />
          {editorial?.above?.paragraphs.slice(1).map((p, i) => (
            <Typography key={i} sx={{ color: "text.secondary", fontSize: { xs: "0.98rem", md: "1.05rem" }, lineHeight: 1.8, maxWidth: 820, mb: 1 }}>
              {p}
            </Typography>
          ))}
          <SeriesGrid cards={cards} toned wide />
        </Wide>
      </Box>

      {editorial?.below && (
        <Box component="section">
          <Wide sx={{ py: { xs: 6, md: 9 } }}>
            <EditorialBlocks blocks={editorial.below} />
          </Wide>
        </Box>
      )}

      {technical && (
        <PressureClasses
          classes={technical.classes}
          bg="#fff"
          sub={copy.connectionsSub}
        />
      )}

      {technical?.bend && <BendRadius rows={technical.bend} bg={GREY_BG} />}

      {copy.industries && <IndustriesStrip text={copy.industries.text} industries={copy.industries.industries} title={copy.industriesTitle ?? `Where HIFLUX ${copy.noun}s Are Used`} />}

      <CertificationsStrip
        ids={copy.certs}
        sub="Made by HIFLUX Co., Ltd. in Korea. Click a certificate to open the PDF."
        bg={GREY_BG}
      />

      {downloads && <DownloadsSection downloads={downloads} />}

      <CategoryFaq category={id} />
    </Box>
  );
}
