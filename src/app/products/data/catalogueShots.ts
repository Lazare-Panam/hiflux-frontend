// Display photos per category, from the HIFLUX e-catalogue (clean, high
// resolution, one part each). Presentation only: series, models and prices
// still come from the product API. The first photo also stands in the banner.
const CAT = "https://pblol2.blob.core.windows.net/hiflux/Products";
const HP = `${CAT}/01-hiflux-products`;
export const CATALOGUE_SHOTS: Record<string, string[]> = {
  "high-pressure-valves": [`${HP}/needle-valve-panel-type.webp`, `${HP}/ball-valve-2-way-lever.webp`, `${HP}/air-operated-valve-normally-closed.webp`],
  "high-pressure-fittings": [`${HP}/manifold-block-4-way.webp`, `${HP}/fitting-gland-closeup.webp`, `${HP}/fitting-accessories-set.webp`],
  "high-pressure-tubing": [`${HP}/high-pressure-tube.webp`, `${HP}/high-pressure-nipples.webp`, `${HP}/coning-tool-cutter.webp`],
  "union-adapters": [`${HP}/union-bulkhead.webp`, `${HP}/adapter-male-to-lok-female.webp`, `${HP}/adapter-1.webp`],
  "high-pressure-regulators": [`${HP}/regulator-4000.webp`, `${HP}/regulator-500.webp`, `${HP}/regulator-blue-handle.webp`],
  "lok-fittings-valves": [`${CAT}/05-lok-fluxlok-fittings-valves/lok-needle-valve-t-handle.webp`, `${CAT}/05-lok-fluxlok-fittings-valves/lok-ball-valve-1.webp`, `${CAT}/05-lok-fluxlok-fittings-valves/lok-union.webp`],
  "pressure-temp-flow": [`${HP}/pressure-gauges-a-type-pair.webp`, `${HP}/thermocouple-tip.webp`, `${HP}/pressure-gauges-j-type-pair.webp`],
};

// Category page banners that must differ from the catalogue shots: the tubing
// series cards now use the tube and nipple shots (data/seriesPhotos), so the
// banner shows other HIFLUX cut-outs and nothing appears twice on the page.
export const BANNER_SHOTS: Record<string, string[]> = {
  "high-pressure-tubing": [`${HP}/coning-tool-spare-collet.webp`, `${HP}/coning-tool-cutter.webp`, `${HP}/tube-support-2-line.webp`],
  "union-adapters": [`${HP}/adapter-male-to-lok-female.webp`, `${HP}/adapters-group.webp`],
};
