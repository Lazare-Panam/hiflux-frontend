/**
 * One model's page (/products/<family>/<series>/variants/<SKU>): photo,
 * title, price, spec table, buy buttons, matching accessories, related models.
 *
 * This file fetches the data and puts the sections in order. The rules are in
 * variantData.ts (tested), the SEO text in variantSeo.ts, and each section is
 * in ./components.
 */
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CtaBanner from "@/app/Common/CtaBanner";
import { Box, Typography, Grid, Divider } from "@mui/material";
import { getProductVariants } from "@/api/useProductVariants";
import { withSpecLabels } from "@/api/seriesCategoryFixes";
import { categorySlug } from "@/api/catalogSlug";
import { categoryLabel } from "@/app/products/data/categories";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import JsonLd from "@/app/seo/JsonLd";
import { SITE_URL, variantProductLd } from "@/app/seo/schema";
import { buildVariantSeo } from "../../../../components/5-one-model/variantSeo";
import {
  ACCESSORY_SERIES,
  FITTINGS_SERIES,
  displaySpecs,
  findVariant,
  findVariantAnyCase,
  matchingAccessories,
  parsePrice,
  relatedModels,
  skuOf,
} from "../../../../components/5-one-model/variantData";
import { BRAND } from "../../../../components/5-one-model/styles";
import VariantImage from "../../../../components/5-one-model/VariantImage";
import PriceTag from "../../../../components/5-one-model/PriceTag";
import SpecTable from "../../../../components/5-one-model/SpecTable";
import BuyButtons from "../../../../components/5-one-model/BuyButtons";
import RequiredAccessories from "../../../../components/5-one-model/RequiredAccessories";
import RelatedModels from "../../../../components/5-one-model/RelatedModels";
import ModelDimensions from "../../../../components/5-one-model/ModelDimensions";
import { seriesDetailsFor } from "@/app/products/data/seriesDetails";
import { modelSizes } from "../../../../components/3-series/details/dimensionsLogic";

// Cache the rendered page (ISR): built on the first visit, then served from
// cache and regenerated in the background at most once an hour. Without this
// every request re-rendered and re-fetched the product API, which SE Ranking
// flagged as "Slow page loading speed".
export const revalidate = 3600;

// No paths are prebuilt at deploy time (there are 1,300+ SKUs); an empty list
// means each page is rendered on its first request and then cached.
export function generateStaticParams() {
  return [];
}

type Props = {
  params: Promise<{ category: string; series: string; sku: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: id, series: productId, sku } = await params;
  const data = await getProductVariants(productId).catch(() => null);
  const variant = data && findVariant(data.variants, sku);
  if (!data || !variant) return { title: "Model Not Found | Hiflux UK" };

  const { title, description } = buildVariantSeo(productId, sku, data.name, withSpecLabels(productId, variant.specs));
  const url = `https://www.hiflux.uk.com/products/${categorySlug(id)}/${productId}/variants/${sku}`;
  // Self-canonical. The site-wide seoplatform injector (layout.tsx) also adds a
  // self-referencing canonical to SKU pages; pointing this one at the parent
  // product produced two conflicting canonicals (SE Ranking "Multiple
  // rel=canonical", Oct 2026). Keep the two in agreement.
  const images = data.thumbnailImage ? [data.thumbnailImage] : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Hiflux UK", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function VariantDetail({ params }: Props) {
  const { category: id, series: productId, sku } = await params;
  const family = categorySlug(id);

  const data = await getProductVariants(productId).catch(() => null);
  const variant = data && findVariant(data.variants, sku);
  if (data && !variant) {
    // SKU URLs keep the case the data uses (some are lowercase, e.g. aov15cs02-s).
    // A link or typed URL in another case (AOV15CS02-S, as printed in the
    // catalogue) moves permanently to the real one instead of a 404.
    const match = findVariantAnyCase(data.variants, sku);
    if (match) permanentRedirect(`/products/${family}/${productId}/variants/${skuOf(match)}`);
  }
  if (!data || !variant) notFound();

  const seo = buildVariantSeo(productId, sku, data.name, withSpecLabels(productId, variant.specs));
  const price = variant.specs["Price"];
  const parsedPrice = parsePrice(price);
  const specs = displaySpecs(withSpecLabels(productId, variant.specs));
  const { related, heading: relatedHeading } = relatedModels(data.variants, variant, data.name);
  // HIFLUX's photo, drawing, sizes and CAD files for this exact model, where the family data has them.
  const dims = seriesDetailsFor(productId, variant.specs)?.dimensions;
  const own = modelSizes(dims, sku);
  const image = own?.photo ?? data.thumbnailImage;

  const rating = variant.specs["Pressure Rating"];
  const tube = variant.specs["Tube Size"];
  const accessories =
    productId === FITTINGS_SERIES && rating && tube
      ? matchingAccessories((await getProductVariants(ACCESSORY_SERIES).catch(() => null))?.variants ?? [], rating, tube)
      : [];

  // URLs use the product's true category slug so schema always agrees with the
  // page's rel=canonical (the old Offer.url used the raw `id`, which could
  // differ from the canonical category and point at a non-canonical URL).
  const seriesUrl = `${SITE_URL}/products/${family}/${productId}`;
  const skuUrl = `${seriesUrl}/variants/${sku}`;
  const productSchema = variantProductLd({
    name: `${data.name} ${sku}`,
    sku,
    image,
    specs,
    skuUrl,
    seriesUrl,
    seriesId: productId,
    seriesName: data.name,
    price: parsedPrice,
  });

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <JsonLd data={productSchema} />
      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 4, md: 6 } }}>
        <Box sx={{ mb: 2 }}>
          <PageBreadcrumbs
            tone="dark"
            items={[
              { label: "Products", href: "/products" },
              { label: categoryLabel(family), href: `/products/${family}` },
              { label: data.name, href: `/products/${family}/${productId}` },
              { label: "All Models", href: `/products/${family}/${productId}/variants` },
              { label: sku },
            ]}
          />
        </Box>

        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 5 }}>
            <VariantImage src={image} alt={`HIFLUX ${sku} ${seo.productType}`} />
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              sx={{
                fontSize: "0.72rem",
                fontWeight: 900,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: BRAND,
                mb: 1,
              }}
            >
              {data.name}
            </Typography>

            <Typography
              component="h1"
              sx={{ fontSize: { xs: "1.6rem", md: "2rem" }, fontWeight: 800, lineHeight: 1.15, textTransform: "uppercase !important" }}
            >
              {seo.h1}
            </Typography>

            {parsedPrice !== null && <PriceTag price={price} />}

            <Divider sx={{ my: 3 }} />

            <SpecTable specs={specs} />

            <BuyButtons productId={productId} sku={sku} name={data.name} thumbnailImage={image} price={parsedPrice} />
          </Grid>
        </Grid>

        {dims && own && <ModelDimensions dims={dims} row={own.row} group={own.group} seriesHref={`/products/${family}/${productId}`} />}

        <RequiredAccessories sku={sku} rating={rating} tube={tube} accessories={accessories} />

        {/* Uses the category exactly as in the address (not the corrected slug), as before. */}
        <RelatedModels heading={relatedHeading} models={related} baseHref={`/products/${id}/${productId}/variants`} image={data.thumbnailImage} />

        <Box sx={{ mt: 8 }}>
          <CtaBanner
            heading={`Need ${sku} or a different size?`}
            body="Send us the part number, quantity and delivery location and we'll come back with a price and the documentation."
          />
        </Box>
      </Box>
    </Box>
  );
}
