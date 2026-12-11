// Corrections to series category data from GET /api/SeriesProduct/categories,
// applied in fetchSeriesCategories until the backend carries the right values.
// Keyed by the stable Category.Name (ids are DB-assigned, see seriesBridge.ts).
// Every entry here is listed in docs/BACKEND-HANDOVER.md; delete it once the
// backend is fixed.
import type { ConfiguratorOption, SeriesCategory } from "./useSeriesCatalog";
import { SERIES_BRIDGE } from "./seriesBridge";

export const SERIES_CATEGORY_FIXES: Record<string, Partial<SeriesCategory>> = {
  // The API has no datasheet for the special valves (HIFLUX's is specialvalve_en.pdf)
  // and gives the whole series -20 to 150°C, which HIFLUX publishes for none of
  // them (the high temperature valve is rated to 500°C, the relief valves have
  // their own ranges). The temperature is left out until the series is split (A37).
  "High Pressure Special Valves": {
    datasheetUrl: "https://hiflux.net/pdf/specialvalve_en.pdf",
    temperatureRange: null,
  },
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
  // The API has no ball valve datasheet; its description says "full-bore" and
  // "minimal torque" (HIFLUX says neither: the bore is the orifice, and a valve
  // left unused needs more force at first), its seat "PTFE / PEEK" (HIFLUX:
  // PEEK) and -20 to 180°C (in no HIFLUX source). Replaced with HIFLUX's own
  // description and features (ballvalve_en.pdf p. 19, hiflux.net).
  "High Pressure Ball Valve - Medium Pressure": {
    datasheetUrl: "https://hiflux.net/pdf/ballvalve_en.pdf",
    description:
      "A ball valve opens, closes or switches the flow with a quarter (90°) or half (180°) turn of the handle. HIFLUX ball valves use a trunnion style ball with PEEK seats pressed on it, so they seal without leaking at low and high pressures.",
    seatMaterial: "PEEK",
    temperatureRange: null,
    keyFeatures: [
      "Trunnion style ball",
      "Quarter (90°) or half (180°) turn",
      "Up to 20,000 psi",
      "PEEK seats for wear, friction and chemical resistance",
      "Viton O-rings, 316 stainless steel body",
      "Handle position shows the flow direction",
      "Panel mountable",
      "Belleville spring washers for longer life and less wear",
    ],
  },
  // The API's text says "3,000-60,000 psi" (right) but adds "fast-acting
  // relief response" and -20 to 150°C, neither from HIFLUX (its maximum is
  // 160°C, no minimum given), and has no datasheet. Replaced with HIFLUX's own
  // description and features (reliefvalve_en.pdf p. 22, hiflux.net wr_id 17).
  "High Pressure Relief Valve - Factory Set": {
    datasheetUrl: "https://hiflux.net/pdf/reliefvalve_en.pdf",
    description:
      "A factory set relief valve protects your system and equipment by venting pressure when it rises above the set pressure, for example after a fault. HIFLUX sets it to the pressure you ask for before it ships and seals it with a pressure tag.",
    temperatureRange: "Up to 160°C",
    keyFeatures: [
      "Set ranges from 3,000 to 60,000 psi",
      "Set at the factory to your pressure, sealed with a pressure tag",
      "Set pressure tolerance ±8%",
      "Metal to metal seat",
      'H6009 (9/16") cone and thread inlet, 1/2" NPT outlet',
      "Other connections with an adapter",
      "Viton O-ring on the piston, stainless steel body",
    ],
  },
};

export const withCategoryFixes = (c: SeriesCategory): SeriesCategory => ({ ...c, ...SERIES_CATEGORY_FIXES[c.name] });

/** Display names for an option and its values; the API's own names stay in use for filtering. */
type OptionLabels = { label?: string; values?: Record<string, string> };

/**
 * Configurator options whose API names mean nothing to a buyer, keyed by
 * Category.Name, then option name. Shown in the configurator, the
 * Specification tab and the quote request. Listed in docs/BACKEND-HANDOVER.md.
 */
export const SERIES_OPTION_LABELS: Record<string, Record<string, OptionLabels>> = {
  // The ball valve's flow type comes as "Finish": "Standard" (HIFLUX's 2-way,
  // -2-90) or "180" (3-way 180° switching, -3-180).
  "High Pressure Ball Valve - Medium Pressure": {
    Finish: { label: "Valve Type", values: { Standard: "2-Way", "180": "3-Way Switching" } },
  },
  // HIFLUX's short names for the 3-way bodies, written as on the needle valves.
  // The model code and the API's pressure are the top of the set range;
  // HIFLUX sells each model by its whole range (RV11FSS09: 3,000 – 11,000 psi).
  "High Pressure Relief Valve - Factory Set": {
    "Pressure Rating": {
      label: "Set Pressure Range",
      values: {
        "11,000 psi": "3,000 – 11,000 psi",
        "21,000 psi": "11,000 – 21,000 psi",
        "30,000 psi": "21,000 – 30,000 psi",
        "45,000 psi": "30,000 – 45,000 psi",
        "60,000 psi": "45,000 – 60,000 psi",
      },
    },
  },
  "Air Operated Valve - Normal Close": {
    "Body Type": { label: "Body Type", values: { "3Way/1on": "3-Way 1 on Pressure", "3Way/2on": "3-Way 2 on Pressure" } },
  },
};

/**
 * A model's specs (GET /api/product/<id>/variants) with the same display labels,
 * for the All Models list and the model page: "Finish: 180" -> "Valve Type: 3-Way Switching".
 */
export function withSpecLabels(seriesId: string, specs: Record<string, string>): Record<string, string> {
  const fixes = SERIES_OPTION_LABELS[SERIES_BRIDGE[seriesId]?.name ?? ""];
  if (!fixes) return specs;
  return Object.fromEntries(Object.entries(specs).map(([k, v]) => (fixes[k] ? [fixes[k].label, fixes[k].values?.[v] ?? v] : [k, v])));
}

/** The options with their display labels filled in (unchanged when there are none). */
export function withOptionLabels(options: ConfiguratorOption[], categoryName: string): ConfiguratorOption[] {
  const fixes = SERIES_OPTION_LABELS[categoryName];
  if (!fixes) return options;
  return options.map((o) => {
    const f = fixes[o.name];
    if (!f) return o;
    return { ...o, label: f.label, values: o.values.map((v) => ({ ...v, label: f.values?.[v.value] })) };
  });
}
