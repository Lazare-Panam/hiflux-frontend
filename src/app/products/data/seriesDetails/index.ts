import type { SeriesDetails } from "./types";
import { NEEDLE_VALVE } from "./needleValve";
import { CHECK_VALVE } from "./checkValve";
import { BALL_VALVE } from "./ballValve";
import { AIR_OPERATED_VALVE } from "./airOperatedValve";
import { RELIEF_VALVE_FACTORY_SET, RELIEF_VALVE_FIELD_ADJUSTABLE, RELIEF_VALVE_PROPORTIONAL } from "./reliefValve";
import { RUPTURE_DISC, SAFETY_HEAD } from "./safetyHead";
import { BLEED_VALVE, CONTROL_VALVE, DBB_VALVE, GAUGE_VALVE, HIGH_TEMP_VALVE } from "./specialValve";

export type { PortType, SeriesDetails, PartNumberGuide, PartNumberSegment, CodeOption, TypeCards, TypeCard, Dimensions, DimensionRow, DimensionSize, DimensionDrawing, Structure, StructureDrawing, StructurePart, SeriesFaq, FaqEntry, FaqIcon } from "./types";

/** Product families that have detail sections. Add one file per family. */
const FAMILIES = {
  "needle-valve": NEEDLE_VALVE,
  "check-valve": CHECK_VALVE,
  "ball-valve": BALL_VALVE,
  "air-operated-valve": AIR_OPERATED_VALVE,
  "relief-valve-factory-set": RELIEF_VALVE_FACTORY_SET,
  "relief-valve-field-adjustable": RELIEF_VALVE_FIELD_ADJUSTABLE,
  "relief-valve-proportional": RELIEF_VALVE_PROPORTIONAL,
  "safety-head": SAFETY_HEAD,
  "rupture-disc": RUPTURE_DISC,
  "gauge-valve": GAUGE_VALVE,
  "bleed-valve": BLEED_VALVE,
  "dbb-valve": DBB_VALVE,
  "high-temperature-valve": HIGH_TEMP_VALVE,
  "control-valve": CONTROL_VALVE,
} satisfies Record<string, SeriesDetails>;

type Family = keyof typeof FAMILIES;

/** Which family each series belongs to (series id -> family). */
const SERIES_FAMILY: Record<string, Family> = {
  "ndl-ultra-100k": "needle-valve",
  "chk-ultra-100k": "check-valve",
  "ball-med-20k": "ball-valve",
  "aov-nc-60k": "air-operated-valve",
  "saf-rel-factory-60k": "relief-valve-factory-set",
};

/**
 * Series that hold several families, told apart by one option: the special
 * valves series (spc-ctrl-75k) holds five special valve types and the field
 * adjustable and proportional relief valves (docs/BACKEND-HANDOVER.md A27, A37), the fitting
 * accessories series (acc-ultra-150k) the safety head and rupture disc (A32).
 */
const FAMILY_BY_OPTION: Record<string, { option: string; values: Record<string, Family> }> = {
  "spc-ctrl-75k": {
    option: "Valve Type",
    values: {
      "Relief Valve - Field Adjustable": "relief-valve-field-adjustable",
      "Relief Valve - Proportional": "relief-valve-proportional",
      // The special valves themselves (specialValve/, A37).
      "Wellhead Gauge Valve": "gauge-valve",
      "Bleed Valve": "bleed-valve",
      "Double Block and Bleed Valve": "dbb-valve",
      "High Temperature Valve": "high-temperature-valve",
      "Control Valve": "control-valve",
    },
  },
  // The safety head and rupture disc are Type values of the fitting accessories series (A32).
  "acc-ultra-150k": {
    option: "Type",
    values: { "Safety Head": "safety-head", "Rupture Disc": "rupture-disc" },
  },
};

/**
 * The detail sections for a series, or undefined if it has none yet. For a
 * series holding several families, `choices` (the configurator's choices, or
 * one model's specs) says which one.
 * This is the one place to swap for the backend later: replace the lookup
 * with a fetch of the series' details endpoint (same SeriesDetails shape).
 */
export function seriesDetailsFor(seriesId: string, choices: Record<string, string> = {}): SeriesDetails | undefined {
  const byOption = FAMILY_BY_OPTION[seriesId];
  const family = byOption ? byOption.values[choices[byOption.option]] : SERIES_FAMILY[seriesId];
  return family ? FAMILIES[family] : undefined;
}
