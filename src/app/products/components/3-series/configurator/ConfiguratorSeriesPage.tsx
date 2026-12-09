/**
 * Series that use the configurator (listed in SERIES_BRIDGE). Fetches the
 * starting data on the server, adds the structured data, then hands over to
 * <SeriesConfigurator>, which runs in the browser.
 */
import { permanentRedirect } from "next/navigation";
import { SERIES_BRIDGE } from "@/api/seriesBridge";
import { categorySlug } from "@/api/catalogSlug";
import { fetchSeriesCategories, fetchConfiguratorState } from "@/api/useSeriesCatalog";
import JsonLd from "@/app/seo/JsonLd";
import { SITE_URL, seriesProductGroupLd, breadcrumbLd } from "@/app/seo/schema";
import { categoryLabel } from "../../../data/categories";
import SeriesConfigurator from "./SeriesConfigurator";
import { SERIES_SEO, seriesHeading } from "./seriesSeo";
import { seriesDetailsFor } from "@/app/products/data/seriesDetails";
import { variantsForSchema } from "../seriesMetadata";

export default async function ConfiguratorSeriesPage({ id, productId }: { id: string; productId: string }) {
  const bridge = SERIES_BRIDGE[productId];
  const family = categorySlug(bridge.catalog);
  // One URL per series: a wrong family segment moves permanently to the right one.
  if (id !== family) permanentRedirect(`/products/${family}/${productId}`);
  const familyLabel = categoryLabel(family);
  // Fetched on the server (cached with the page, ISR) so the specs, options
  // and key features are in the initial HTML; the browser takes over from there.
  const initialCategory = (await fetchSeriesCategories().catch(() => []))?.find((c) => c.name === bridge.name) ?? null;
  const initialConfig = initialCategory
    ? await fetchConfiguratorState(String(initialCategory.categoryId), {}).catch(() => null)
    : null;
  const seriesUrl = `${SITE_URL}/products/${family}/${productId}`;
  const variants = await variantsForSchema(productId, seriesUrl, bridge.name);
  const prices = variants.map((v) => v.price).filter((p) => p > 0);
  const groupSchema = seriesProductGroupLd({
    name: seriesHeading(productId) ?? bridge.name,
    description: SERIES_SEO[productId]?.description ?? initialCategory?.description ?? undefined,
    image: initialConfig?.imageUrl ?? undefined,
    category: familyLabel,
    seriesUrl,
    seriesId: productId,
    minPrice: prices.length ? Math.min(...prices) : null,
    maxPrice: prices.length ? Math.max(...prices) : null,
    models: variants.length || undefined,
    variants,
    variesBy: initialConfig?.options.map((o) => o.name),
  });
  // FAQPage markup, kept identical to the visible FAQ at the bottom.
  const faq = seriesDetailsFor(productId)?.faq;
  const faqSchema = faq && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      {groupSchema && <JsonLd data={groupSchema} />}
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: familyLabel, url: `${SITE_URL}/products/${family}` },
          { name: seriesHeading(productId) ?? bridge.name },
        ])}
      />
      <SeriesConfigurator seriesId={productId} initialCategory={initialCategory} initialConfig={initialConfig} />
    </>
  );
}
