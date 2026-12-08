/**
 * Category page, OLD design (categories not yet moved to ../new-design/):
 * hero, scrolling facts, "Choose a series" grid, our editorial, key features
 * and the closing banner. Server-rendered: all content is in the first HTML,
 * and the only interaction is links.
 */
import { Box, Container, Typography } from "@mui/material";
import type { ProductCatalog } from "@/api/useProductCatalog";
import { getCategoryEditorial } from "@/app/products/data/editorial";
import { EditorialBlocks } from "@/app/products/components/2-category/editorial/ProductEditorial";
import CtaBanner from "@/app/Common/CtaBanner";
import SeriesGrid from "@/app/products/components/2-category/series-grid/SeriesGrid";
import { getCategoryCards } from "@/app/products/components/2-category/series-grid/categoryCards";
import CatalogHero from "./CatalogHero";
import Marquee from "./Marquee";
import KeyFeatures from "./KeyFeatures";

export default async function CatalogView({
  data,
  id,
}: {
  data: ProductCatalog;
  id: string;
}) {
  // Frontend-only editorial overlay (undefined for categories without one).
  const editorial = getCategoryEditorial(id);
  // The API's hero, or one built from the banner fields.
  const hero = data.hero ?? { overline: undefined, title: data.bannerTitle, subtitle: data.bannerSubtitle };

  const { products, cards, totalModels, maxPsi } = await getCategoryCards(data, id);
  const stats = [
    { value: String(products.length), label: "Series" },
    ...(maxPsi ? [{ value: `${maxPsi.toLocaleString("en-GB")} psi`, label: "Highest rating" }] : []),
    ...(totalModels ? [{ value: totalModels.toLocaleString("en-GB"), label: "Models" }] : []),
  ];

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <CatalogHero
        id={id}
        crumb={data.bannerTitle ?? hero.title}
        overline={hero.overline}
        title={editorial?.bannerTitle ?? hero.title ?? data.bannerTitle}
        subtitle={hero.subtitle}
        stats={stats}
        tiles={products.slice(0, 3)}
      />

      {data.marquee && <Marquee items={data.marquee} />}

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        {/* CHOOSE A SERIES */}
        <Box id="products" sx={{ mb: { xs: 8, md: 10 }, scrollMarginTop: 110 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 2, mb: 1.5 }}>
            <Typography component="h2" sx={{ fontSize: { xs: "1.6rem", md: "2.1rem" }, fontWeight: 800, letterSpacing: "-0.02em", textTransform: "none" }}>
              Choose a series
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "0.92rem", textTransform: "none" }}>
              Every model with prices online, or ask us about any series.
            </Typography>
          </Box>
          {editorial?.above?.paragraphs.map((p, i) => (
            <Typography key={i} sx={{ color: "text.secondary", fontSize: { xs: "0.98rem", md: "1.05rem" }, lineHeight: 1.8, maxWidth: 820, mb: 1, textTransform: "none" }}>
              {p}
            </Typography>
          ))}
          <SeriesGrid cards={cards} />
        </Box>
      </Container>

      {/* Reference sections + closing banner on a light-blue band */}
      <Box sx={{ bgcolor: "#f3f6fa", "& .MuiTypography-root": { textTransform: "none" } }}>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
          {/* EDITORIAL SECTIONS (frontend overlay, below the grid) */}
          {editorial?.below && <EditorialBlocks blocks={editorial.below} />}

          {data.keyFeatures && <KeyFeatures features={data.keyFeatures} />}

          {/* Every category ends on the blue banner; fittings/tubing bring their own. */}
          {!editorial?.below?.some((b) => b.type === "cta") && (
            <Box sx={{ mt: editorial?.below || data.keyFeatures ? { xs: 6, md: 8 } : 0 }}>
              <CtaBanner />
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
}
