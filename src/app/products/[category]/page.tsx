import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCatalog, ProductType } from "@/api/useProductCatalog";
import CatalogView from "@/app/products/components/2-category/old-design/CatalogView";
import CategoryView from "@/app/products/components/2-category/new-design/CategoryView";

// Categories already moved to the /products design (CategoryView). The rest
// keep the older CatalogView until they are switched over one by one.
const NEW_DESIGN = new Set(["high-pressure-valves", "high-pressure-fittings", "high-pressure-tubing", "union-adapters", "high-pressure-regulators", "lok-fittings-valves", "pressure-temp-flow"]);
import ProductDetailContent from "../components/2-category/grid-design/ProductDetailContent";
import { getCategoryEditorial } from "../data/editorial";
import JsonLd from "@/app/seo/JsonLd";
import { SITE_URL, breadcrumbLd } from "@/app/seo/schema";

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

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: id } = await params;

  const data = await getCatalog(id).catch(() => null);
  if (!data) {
    return { title: "High-Pressure Products | Hiflux UK" };
  }

  const seo = data.seo;
  // Frontend editorial overlay takes precedence for title/description/canonical
  // (the catalog API returns null seo for the overlaid categories).
  const editorial = getCategoryEditorial(id);
  const title =
    editorial?.seo?.title ?? seo?.title ?? data.bannerTitle ?? "High-Pressure Products | Hiflux UK";
  const description =
    editorial?.seo?.description ?? seo?.description ?? data.bannerSubtitle ?? "";
  const ogImage = seo?.ogImage ?? data.bannerImage;
  const canonical =
    editorial?.canonical ?? seo?.canonical ?? `https://www.hiflux.uk.com/products/${id}`;

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: "Hiflux UK",
      title,
      description,
      url: canonical,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function ProductCatalogPage({ params }: Props) {
  const { category: id } = await params;

  const data = await getCatalog(id).catch(() => null);
  if (!data) notFound();

  const breadcrumbSchema = breadcrumbLd([
    { name: "Home", url: SITE_URL },
    { name: "Products", url: `${SITE_URL}/products` },
    { name: data.bannerTitle ?? id, url: `${SITE_URL}/products/${id}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {data.type === ProductType.Grid ? (
        <ProductDetailContent id={id} />
      ) : NEW_DESIGN.has(id) ? (
        <CategoryView data={data} id={id} />
      ) : (
        <CatalogView data={data} id={id} />
      )}
    </>
  );
}
