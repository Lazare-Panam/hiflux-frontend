"use client";

import { useQueries } from "@tanstack/react-query";
import { fetchCatalog } from "@/api/useProductCatalog";

// Reads series names, descriptions and images live from the product API (the
// backend is the source of truth). Callers only choose which series to show.
export type SeriesRef = { category: string; id: string };
export type ApiSeries = { id: string; name: string; description: string; image: string; href: string };

export function useApiSeries(refs: SeriesRef[]): { series: ApiSeries[]; loading: boolean } {
  const categories = [...new Set(refs.map((r) => r.category))];
  const results = useQueries({
    queries: categories.map((id) => ({
      queryKey: ["catalog", id],
      queryFn: () => fetchCatalog(id),
      staleTime: 60 * 60 * 1000,
    })),
  });

  const byId = new Map<string, { name: string; description: string; image: string }>();
  results.forEach((r) =>
    r.data?.products?.forEach((p) =>
      byId.set(p.id, { name: p.name, description: p.description ?? "", image: p.thumbnailImage }),
    ),
  );

  const series = refs.flatMap((r) => {
    const p = byId.get(r.id);
    return p && p.image ? [{ id: r.id, ...p, href: `/products/${r.category}/${r.id}` }] : [];
  });
  return { series, loading: results.some((r) => r.isLoading) };
}
