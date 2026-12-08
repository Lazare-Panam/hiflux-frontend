/**
 * Page title/description and structured-data helpers for a series page.
 * Server-side only (it calls the product API).
 */
import type { Metadata } from "next";
import { SERIES_BRIDGE } from "@/api/seriesBridge";
import { categorySlug } from "@/api/catalogSlug";
import { getProductVariants } from "@/api/useProductVariants";
import { SITE_URL } from "@/app/seo/schema";
import { SERIES_SEO } from "./configurator/seriesSeo";

// Trim to a meta-description-friendly length (<=158 chars recommended) without
// cutting a word in half; appends an ellipsis only when actually truncated.
export function metaDescription(text: string, max = 155): string {
  const t = (text ?? "").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.–-]+$/, "")}…`;
}

// Metadata for a series served by the SQL-backed configurator. Its one URL is
// /products/<family>/<series>; /series/<id> 308s here (next.config.ts).
export function seriesMetadata(productId: string): Metadata {
  const bridge = SERIES_BRIDGE[productId];
  const seo = SERIES_SEO[productId];
  const title = seo?.title ?? `${bridge.name} | Hiflux UK`;
  const description =
    seo?.description ??
    `${bridge.name} from Hiflux UK: configure size, pressure rating and connections, with pricing and technical datasheets.`;
  const canonical = `${SITE_URL}/products/${categorySlug(bridge.catalog)}/${productId}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: "website", siteName: "Hiflux UK", title, description, url: canonical },
  };
}

// Models of a series for the ProductGroup schema: name, SKU, page URL, price.
export async function variantsForSchema(productId: string, seriesUrl: string, seriesName: string) {
  const v = await getProductVariants(productId).catch(() => null);
  return (v?.variants ?? []).map((m) => {
    const sku = m.specs["SKU"] ?? m.id;
    return {
      sku,
      name: `HIFLUX ${sku} ${seriesName}`,
      url: `${seriesUrl}/variants/${sku}`,
      price: Number(m.specs["Price"]) || 0,
      // Same photo the SKU page shows; Google requires an image on every variant.
      image: v?.thumbnailImage || undefined,
      size: m.specs["Tube Size"] ?? m.specs["Size"] ?? undefined,
      material: m.specs["Body Material"] ?? m.specs["Material"] ?? undefined,
    };
  });
}
