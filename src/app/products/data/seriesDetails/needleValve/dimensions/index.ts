import type { DimensionRow } from "../../types";
import { STRAIGHT } from "./straight";
import { ANGLE } from "./angle";
import { THREE_WAY_1_ON } from "./threeWay1On";
import { THREE_WAY_2_ON } from "./threeWay2On";
import { THREE_WAY_2_STEM } from "./threeWay2Stem";

/**
 * Needle valve dimensions (mm), one row per model we sell (the 106 in the
 * product API). Copied from HIFLUX's spec tables on hiflux.net
 * (product-ko/html/nv*sub.html, Dec 2026); HIFLUX marks them "for reference
 * only". Models HIFLUX publishes no table for have no `size` and show
 * "Dimensions on request" (see docs/BACKEND-HANDOVER.md, A6). `photo` is a key
 * into Dimensions.photos (HIFLUX's photo for that pressure class and body).
 * One file per body type. Generated: edit values only to match HIFLUX's published tables.
 */
export const NEEDLE_VALVE_DIMENSIONS: DimensionRow[] = [...STRAIGHT, ...ANGLE, ...THREE_WAY_1_ON, ...THREE_WAY_2_ON, ...THREE_WAY_2_STEM];
