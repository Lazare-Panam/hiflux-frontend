// Corrections to series category data from GET /api/SeriesProduct/categories,
// applied in fetchSeriesCategories until the backend carries the right values.
// Keyed by the stable Category.Name (ids are DB-assigned, see seriesBridge.ts).
// Every entry here is listed in docs/BACKEND-HANDOVER.md; delete it once the
// backend is fixed.
import type { SeriesCategory } from "./useSeriesCatalog";

export const SERIES_CATEGORY_FIXES: Record<string, Partial<SeriesCategory>> = {
  // The API links the hydrogen (HRS) valve catalogue; this series is the
  // ultra high pressure needle valve, whose catalogue is needlevalve_en.pdf.
  "High Pressure Needle Valve - Ultra High Pressure": {
    datasheetUrl: "https://hiflux.net/pdf/needlevalve_en.pdf",
  },
};

export const withCategoryFixes = (c: SeriesCategory): SeriesCategory => ({ ...c, ...SERIES_CATEGORY_FIXES[c.name] });
