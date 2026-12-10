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
  // The API has no datasheet for the check valves; HIFLUX's is checkvalve_en.pdf.
  // The API's text describes a spring-loaded poppet "rated to 100,000 psi" with a
  // -20 to 150°C range and "low cracking pressure", none of which HIFLUX
  // publishes, and says metal-to-metal seat. Replaced with the catalogue's own
  // description and features (checkvalve_en.pdf p. 12); no temperature.
  "High Pressure Check Valve - Ultra High Pressure": {
    datasheetUrl: "https://hiflux.net/pdf/checkvalve_en.pdf",
    description:
      "A check valve lets gas or liquid flow one way and blocks it from flowing back. HIFLUX check valves seal with an O-ring or a ball, work with both gas and liquid, and come in a range of pressures, tube sizes and sealing types.",
    seatMaterial: "O-ring or ball",
    temperatureRange: null,
    keyFeatures: [
      "Two sealing types: O-ring and ball",
      "Easy O-ring and ball replacement",
      "Cold worked 316 stainless steel",
      "Cone and thread connections to prevent gas and liquid leaks",
      "One-way flow for both gas and liquid",
    ],
  },
};

export const withCategoryFixes = (c: SeriesCategory): SeriesCategory => ({ ...c, ...SERIES_CATEGORY_FIXES[c.name] });
