import type { SeriesDetails } from "./types";
import { NEEDLE_VALVE } from "./needleValve";
import { CHECK_VALVE } from "./checkValve";
import { BALL_VALVE } from "./ballValve";
import { AIR_OPERATED_VALVE } from "./airOperatedValve";

export type { PortType, SeriesDetails, PartNumberGuide, PartNumberSegment, CodeOption, TypeCards, TypeCard, Dimensions, DimensionRow, DimensionSize, DimensionDrawing, Structure, StructureDrawing, StructurePart, SeriesFaq, FaqEntry, FaqIcon } from "./types";

/** Product families that have detail sections. Add one file per family. */
const FAMILIES = {
  "needle-valve": NEEDLE_VALVE,
  "check-valve": CHECK_VALVE,
  "ball-valve": BALL_VALVE,
  "air-operated-valve": AIR_OPERATED_VALVE,
} satisfies Record<string, SeriesDetails>;

type Family = keyof typeof FAMILIES;

/** Which family each series belongs to (series id -> family). */
const SERIES_FAMILY: Record<string, Family> = {
  "ndl-ultra-100k": "needle-valve",
  "chk-ultra-100k": "check-valve",
  "ball-med-20k": "ball-valve",
  "aov-nc-60k": "air-operated-valve",
};

/**
 * The detail sections for a series, or undefined if it has none yet.
 * This is the one place to swap for the backend later: replace the lookup
 * with a fetch of the series' details endpoint (same SeriesDetails shape).
 */
export function seriesDetailsFor(seriesId: string): SeriesDetails | undefined {
  const family = SERIES_FAMILY[seriesId];
  return family ? FAMILIES[family] : undefined;
}
