/**
 * A series page (/products/<family>/<series>).
 *
 * Two kinds of series share this address:
 *  - series in SERIES_BRIDGE use the configurator -> ConfiguratorSeriesPage.tsx
 *  - the rest show a fixed layout (below): photo, title, specs, models box,
 *    applications and related products.
 * Each section is in ./components; SEO helpers are in ./seo.ts.
 */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERIES_BRIDGE } from '@/api/seriesBridge';
import { Box } from '@mui/material';
import PageBreadcrumbs from '@/app/Common/PageBreadcrumbs';
import { summarise } from '@/app/products/data/seriesSummary';
import { getProductDetail } from '@/api/useProductDetail';
import { categorySlug } from '@/api/catalogSlug';
import { getCatalog } from '@/api/useProductCatalog';
import { categoryLabel } from '../../data/categories';
import JsonLd from '@/app/seo/JsonLd';
import { SITE_URL, seriesProductGroupLd, breadcrumbLd } from '@/app/seo/schema';
import { metaDescription, seriesMetadata, variantsForSchema } from '../../components/3-series/seriesMetadata';
import ConfiguratorSeriesPage from '../../components/3-series/configurator/ConfiguratorSeriesPage';
import ProductDetailImage from '../../components/3-series/ProductDetailImage';
import ProductSpecsTable from '../../components/3-series/ProductSpecsTable';
import ProductFeatureChips from '../../components/3-series/ProductFeatureChips';
import RelatedProducts from '../../components/3-series/RelatedProducts';
import TrustTiles from '../../components/3-series/TrustTiles';
import ProductOverview from '../../components/3-series/ProductOverview';
import TitleBlock from '../../components/3-series/TitleBlock';
import ModelsBox from '../../components/3-series/ModelsBox';
import GuideLinks from '../../components/3-series/GuideLinks';
import ApplicationsBand from '../../components/3-series/ApplicationsBand';
import { column } from '../../components/3-series/pageStyles';
import { HIDE_SERIES_APPLICATIONS } from '../../data/categoryExtras';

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

type Props = { params: Promise<{ category: string; series: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series: productId } = await params;
  if (productId in SERIES_BRIDGE) return seriesMetadata(productId);

  const data = await getProductDetail(productId).catch(() => null);
  if (!data) {
    return { title: 'Product Not Found | Hiflux UK' };
  }

  const title = `${data.name} | Hiflux UK`;
  const description = metaDescription(data.description);
  const images = data.image ? [{ url: data.image }] : undefined;
  // Canonical always uses the product's TRUE category so the same product
  // reached via a wrong-category URL collapses to one indexed page.
  const canonical = `https://www.hiflux.uk.com/products/${categorySlug(data.catalogId)}/${productId}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName: 'Hiflux UK',
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: data.image ? [data.image] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { category: id, series: productId } = await params;

  // Series migrated to the SQL-backed configurator are served right here with a
  // 200 (no redirect), so the sitemap, canonical and internal links all agree.
  if (SERIES_BRIDGE[productId]) return <ConfiguratorSeriesPage id={id} productId={productId} />;

  const data = await getProductDetail(productId).catch(() => null);
  if (!data) notFound();

  // Always use the product's real category for on-page links/breadcrumbs so a
  // visit via a wrong-category URL still emits correct, non-duplicating links.
  const catalogId = categorySlug(data.catalogId);
  // Proper category name where we have one ("LOK Fittings & Valves", not "Lok Fittings Valves").
  const category = categoryLabel(catalogId);

  const summary = await summarise({ id: productId }).catch(() => null);
  // Other series in this category: Related products falls back to these when
  // the product data's related IDs don't exist.
  const siblings = ((await getCatalog(catalogId).catch(() => null))?.products ?? []).map((p) => p.id).filter((id) => id !== productId);
  // Key-spec strip under the title (pressure, tube size, connection, material).
  const keySpecs = (summary?.rows ?? []).filter(([k]) => k !== 'Price').slice(0, 4);
  const models = summary?.models ?? 0;
  const variantsHref = `/products/${catalogId}/${productId}/variants`;
  const guide = catalogId === 'high-pressure-fittings' || catalogId === 'high-pressure-tubing';

  // Series hub = ProductGroup; its SKU pages declare isVariantOf this @id.
  const seriesUrl = `${SITE_URL}/products/${catalogId}/${productId}`;
  const productSchema = seriesProductGroupLd({
    name: data.name,
    description: data.description,
    image: data.image,
    category,
    specs: data.specs,
    seriesUrl,
    seriesId: productId,
    minPrice: summary?.minPrice,
    maxPrice: summary?.maxPrice,
    models,
    variants: await variantsForSchema(productId, seriesUrl, data.name),
    variesBy: Object.keys(data.specs ?? {}),
  });
  const breadcrumbSchema = breadcrumbLd([
    { name: 'Home', url: SITE_URL },
    { name: 'Products', url: `${SITE_URL}/products` },
    { name: category, url: `${SITE_URL}/products/${catalogId}` },
    { name: data.name, url: seriesUrl },
  ]);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb bar */}
      <Box sx={{ borderBottom: '1px solid rgba(15,40,70,0.08)', bgcolor: '#fff' }}>
        <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 3 }, py: 1.5, '& nav': { mb: 0 } }}>
          <PageBreadcrumbs
            schema={false}
            tone="dark"
            items={[
              { label: 'Products', href: '/products' },
              { label: category, href: `/products/${catalogId}` },
              { label: data.name },
            ]}
          />
        </Box>
      </Box>

      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 3 }, py: { xs: 4, md: 6 } }}>
        <Box
          sx={{
            display: { xs: 'flex', md: 'grid' },
            flexDirection: 'column',
            gap: { xs: 3, md: 7 },
            gridTemplateColumns: { md: '1fr 1.05fr' },
            alignItems: { xs: 'stretch', md: 'start' },
          }}
        >
          {/* LEFT: image, trust tiles, overview */}
          <Box sx={column}>
            <Box sx={{ order: 2 }}>
              <ProductDetailImage image={data.image} name={data.name} />
            </Box>
            <TrustTiles />
            <ProductOverview text={data.description} />
          </Box>

          {/* RIGHT: title, key specs, details, models box */}
          <Box sx={column}>
            <TitleBlock category={category} name={data.name} tagline={data.features?.[0]} keySpecs={keySpecs} />

            <Box sx={{ order: 3, display: 'flex', flexDirection: 'column', gap: 3.5, mt: { md: 1 } }}>
              <ProductSpecsTable specs={data.specs} />
              <ProductFeatureChips features={data.features} />
              <ModelsBox models={models} minPrice={summary?.minPrice} variantsHref={variantsHref} />
              {guide && <GuideLinks catalogId={catalogId} category={category} />}
            </Box>
          </Box>
        </Box>
      </Box>

      {!HIDE_SERIES_APPLICATIONS.has(catalogId) && <ApplicationsBand applications={data.applications} temperature={data.temperature} />}

      {/* Related products (renders its own light-blue band, or nothing) */}
      <RelatedProducts productIds={data.relatedProducts ?? []} fallbackIds={siblings} />
    </Box>
  );
}
