import { useQuery } from "@tanstack/react-query";
import axiosClient from "./axiosClient";
import { withCategoryFixes } from "./seriesCategoryFixes";

// Re-exported for existing importers; defined in a plain module so server
// components (the product-page redirect) can use it too.
export { SERIES_BRIDGE } from "./seriesBridge";
export type { SeriesBridge } from "./seriesBridge";

// --- Shapes returned by the SQL-backed SeriesProduct API (Hiflux.API) ---

export interface SeriesCertificate {
  label: string;
  url: string;
}

export interface SeriesCategory {
  categoryId: number;
  name: string;
  catalogUrl?: string | null;
  cadUrl?: string | null;
  description?: string | null;
  bodyMaterial?: string | null;
  seatMaterial?: string | null;
  design?: string | null;
  temperatureRange?: string | null;
  approvals?: string | null;
  datasheetUrl?: string | null;
  keyFeatures: string[];
  certificates: SeriesCertificate[];
}

export interface ConfiguratorValue {
  value: string;
  available: boolean;
  /** What to show instead of `value` (frontend only, see seriesCategoryFixes.ts). */
  label?: string;
}

export interface ConfiguratorOption {
  filterId: number;
  name: string;
  /** What to show instead of `name` (frontend only, see seriesCategoryFixes.ts). */
  label?: string;
  sortOrder: number;
  values: ConfiguratorValue[];
}

export interface ResolvedProduct {
  productId: number;
  partNumber: string;
  productStatus: string;
  familyDescription?: string | null;
  detailDescription?: string | null;
  imageUrl?: string | null;
  price?: number | null;
  specs: { filter: string; value: string }[];
}

export interface ConfiguratorState {
  options: ConfiguratorOption[];
  matchCount: number;
  totalCount: number;
  resolved: ResolvedProduct | null;
  imageUrl?: string | null;
}

export const fetchSeriesCategories = async (): Promise<SeriesCategory[]> => {
  const { data } = await axiosClient.get<SeriesCategory[]>(
    `/api/SeriesProduct/categories`,
  );
  return data.map(withCategoryFixes);
};

// Resolve a series by its stable Category.Name (the id is whatever the DB
// assigned). Returns null if that name isn't seeded yet.
export const useSeriesCategoryByName = (name: string) =>
  useQuery({
    queryKey: ["series-category-by-name", name],
    queryFn: async () => {
      const cats = await fetchSeriesCategories();
      return cats.find((c) => c.name === name) ?? null;
    },
    enabled: !!name,
  });

// --- Server-side configurator (no full product download) ---

export const fetchConfiguratorState = async (
  categoryId: string,
  selection: Record<string, string>,
): Promise<ConfiguratorState> => {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(selection))
    params.append(`filters[${k}]`, v);
  const qs = params.toString();
  const { data } = await axiosClient.get<ConfiguratorState>(
    `/api/SeriesProduct/categories/${categoryId}/configure${qs ? `?${qs}` : ""}`,
  );
  return data;
};

export const useSeriesConfigurator = (
  categoryId: string,
  selection: Record<string, string>,
) =>
  useQuery({
    queryKey: ["series-configurator", categoryId, selection],
    queryFn: () => fetchConfiguratorState(categoryId, selection),
    enabled: !!categoryId,
    // Keep the previous options on screen while the next selection resolves,
    // so the buttons don't flash/empty between clicks.
    placeholderData: (prev) => prev,
  });
