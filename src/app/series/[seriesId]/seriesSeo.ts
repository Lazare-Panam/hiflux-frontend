// Per-series <title>, meta description and H1 (from the Hike SEO review, Nov 2026).
// Plain module (no React) so both the server layout and the client page can import it.
// Series not listed here fall back to their SERIES_BRIDGE name.
import { SERIES_BRIDGE } from "@/api/seriesBridge";

export interface SeriesSeo {
  title: string;
  description: string;
  h1: string;
}

export const SERIES_SEO: Record<string, SeriesSeo> = {
  "ball-med-20k": {
    title: "Medium Pressure Ball Valves 20,000 psi Series – Hiflux",
    description:
      "Medium pressure ball valves rated to 20,000 psi, with full-bore trunnion design for reliable quarter-turn shut-off in demanding industrial systems.",
    h1: "Medium Pressure Ball Valves – 20,000 psi",
  },
  "chk-ultra-100k": {
    title: "Ultra High Pressure Check Valves 100,000 psi CHK Ultra 100K Series – Hiflux",
    description:
      "Ultra-high-pressure check valves rated to 100,000 psi, engineered for reliable reverse-flow protection with UNF cone-and-thread sealing in critical systems.",
    h1: "Ultra High Pressure Check Valves – 100,000 psi",
  },
  "ndl-ultra-100k": {
    title: "NDL Ultra 100K Needle Valves 100,000 psi High Pressure Series – Hiflux",
    description:
      "Ultra high pressure needle valves rated to 100,000 psi, with UNF cone-and-thread connections for hydraulic test, hydrogen and research systems.",
    h1: "Ultra High Pressure Needle Valves – 100,000 psi",
  },
};

/** H1 text for a series: the reviewed heading, else the series name. */
export function seriesHeading(seriesId: string): string | undefined {
  return SERIES_SEO[seriesId]?.h1 ?? SERIES_BRIDGE[seriesId]?.name;
}
