import type { ProductCatalog, ProductItem } from "@/api/useProductCatalog";
import { getSeriesSummaries, summariseSubset, type SeriesSummary } from "@/app/products/data/seriesSummary";
import type { GridCard } from "./SeriesGrid";
import { EXTRA_CARDS, SUBGROUPS } from "@/app/products/data/categoryExtras";
import { seriesPhoto } from "@/app/products/data/seriesPhotos";

export type CategoryCards = {
  /** The category's own series that have a detail record. */
  products: ProductItem[];
  summaries: Record<string, SeriesSummary>;
  /** Cards for the "Choose a series" grid, grouped by type. */
  cards: GridCard[];
  totalModels: number;
  /** Models with an online price (some categories are quote-only). */
  pricedModels: number;
  maxPsi: number;
};

/**
 * Everything a category page lists, from the product API: the series cards
 * (plus frontend extras, see categoryExtras) and headline numbers. Shared by
 * the category layouts so they always show the same series.
 */
export async function getCategoryCards(data: ProductCatalog, id: string): Promise<CategoryCards> {
  const summaries = await getSeriesSummaries(data.products);
  // Only series with a detail record: new categories (e.g. LOK) are filled in
  // gradually and a series without one would link to a 404.
  const products = data.products.filter((p) => summaries[p.id]?.hasDetail);
  const all = products.map((p) => summaries[p.id]);

  const subgroups = SUBGROUPS[id] ?? {};
  const extras = await Promise.all(
    (EXTRA_CARDS[id] ?? []).map(async (x): Promise<GridCard | null> => {
      const summary = await summariseSubset(x.seriesId, x.specKey, x.values).catch(() => null);
      if (!summary || summary.models === 0) return null;
      return {
        key: x.key,
        product: { id: x.seriesId, name: x.name, tag: x.tag, thumbnailImage: x.thumbnailImage } as ProductItem,
        summary,
        href: `/products/${x.seriesCategory}/${x.seriesId}`,
        type: x.tag,
        subgroup: subgroups[x.key],
        option: { name: x.option, value: x.optionValue },
      };
    }),
  );
  const cards: GridCard[] = [
    ...products.map((p) => ({
      key: p.id,
      // Our sharper photo where the API's is a small one (data/seriesPhotos).
      product: { ...p, thumbnailImage: seriesPhoto(p.id) ?? p.thumbnailImage },
      summary: summaries[p.id],
      href: `/products/${id}/${p.id}`,
      type: p.tag ?? p.name,
      subgroup: subgroups[p.id],
    })),
    ...extras.filter((c): c is GridCard => c !== null),
  ];
  // Keep each type together (extras sit next to the series of the same type).
  const typeOrder = [...new Set(cards.map((c) => c.type))];
  cards.sort((a, b) => typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type));

  return {
    products,
    summaries,
    cards,
    totalModels: all.reduce((n, s) => n + s.models, 0),
    pricedModels: all.reduce((n, s) => n + (s.pricedModels ?? 0), 0),
    maxPsi: Math.max(0, ...all.map((s) => s.maxPsi ?? 0)),
  };
}
