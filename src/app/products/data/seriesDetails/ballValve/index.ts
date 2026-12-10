import type { SeriesDetails } from "../types";
import { BALL_VALVE_DIMENSIONS } from "./dimensions";
import { BALL_VALVE_STRUCTURE } from "./structure";
import { BALL_VALVE_FAQ } from "./faq";
import { PORT_TYPES } from "../ports";

const IMG = "https://pblol2.blob.core.windows.net/hiflux/ball-valve";
const PHOTO = `${IMG}/photos`;
const DRAW = `${IMG}/drawings`;
const FLOW = `${IMG}/flow`;

/**
 * Ball valves (series ball-med-20k). The API's option "Finish" is the valve
 * type: "Standard" = 2-way (HIFLUX -2-90), "180" = 3-way switching (HIFLUX
 * -3-180); it is shown as "Valve Type" (src/api/seriesCategoryFixes.ts).
 * Codes follow HIFLUX's numbering (catalogue ballvalve_en.pdf p. 4), limited
 * to the codes our 22 ball valve part numbers use, plus "on request" ones.
 * Photos: the 2-way is HIFLUX's catalogue shot of BV2003S04-2-90 (p. 19); the
 * 3-way one frame of HIFLUX's 360° view (hiflux.net, BVNS04-3-180).
 */
export const BALL_VALVE: SeriesDetails = {
  partNumber: {
    example: "BV2003S04-S",
    segments: [
      { label: "Product", code: "BV", options: [{ code: "BV", meaning: "Ball valve" }] },
      {
        label: "Pressure",
        code: "20",
        options: [
          { code: "20", meaning: "20,000 psi" },
          { code: "N", meaning: "NPT female, 15,000 psi" },
          { code: "15", meaning: "15,000 psi (on request)" },
          { code: "P", meaning: "PT female (on request)" },
        ],
      },
      {
        label: "Orifice",
        code: "03",
        options: [
          { code: "03", meaning: "4.8 mm" },
          { code: "05", meaning: "8 mm" },
        ],
      },
      {
        label: "Material",
        code: "S",
        options: [{ code: "S", meaning: "316 stainless steel" }],
      },
      {
        label: "Tube Size",
        code: "04",
        options: [
          { code: "04", meaning: '1/4"' },
          { code: "06", meaning: '3/8"' },
          { code: "08", meaning: '1/2"' },
          { code: "09", meaning: '9/16"' },
        ],
      },
      {
        label: "Valve Type",
        code: "-S",
        options: [
          { code: "-S", meaning: "2-way, 90°" },
          { code: "-180", meaning: "3-way switching, 180°" },
          { code: "-3-90", meaning: "3-way diverter (on request)" },
        ],
      },
    ],
  },
  types: {
    option: "Finish",
    // HIFLUX has one photo per type (the same two on all its sites), so the
    // page notes when yours differs in pressure (and so in ports).
    photoNoteOption: "Pressure Rating",
    items: [
      {
        value: "Standard",
        code: "-S",
        description: "Two ports in line. A quarter turn (90°) of the handle opens or closes the flow; the handle's position shows whether it is open.",
        image: `${PHOTO}/2-way.jpg`,
        imageRating: "20,000 psi",
        imageModel: "BV2003S04, tube ports",
        flowImage: `${FLOW}/2-way-open.png`,
      },
      {
        value: "180",
        code: "-180",
        description: "A third port underneath. Half a turn (180°) switches the flow from one side port to the other, with a closed position in between.",
        image: `${PHOTO}/3-way.jpg`,
        imageRating: "15,000 psi",
        imageModel: "BVN03S04-180, NPT female ports",
        flowImage: `${FLOW}/3-way-open-left.png`,
      },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "Drawing and sizes for the model you configure.",
    tabOption: "Finish",
    tabs: [
      { value: "Standard", label: "2-Way" },
      { value: "180", label: "3-Way Switching" },
    ],
    filterOption: "Orifice Size",
    start: { Finish: "Standard", "Orifice Size": "4.8 mm" },
    sizeOption: "Tube Size",
    orificeLabel: "Min. Orifice",
    legend: [
      "A: Overall length, port to port",
      "B: Bottom connector below the body",
      "C: Body width",
      "D: Body height",
      "E: Port centre to top of body",
      "F: Body base to top of handle",
      "G, H: Mounting hole position",
      "I: Mounting hole diameter (through)",
      "J: Handle length from the stem",
      "Block: Body thickness",
      "Panel Ø: Panel hole diameter",
      "Panel Max: Thickest panel it mounts through",
    ],
    notes: ["All dimensions are in millimetres and for reference only; HIFLUX may change them without notice. Min. Orifice is the smallest bore through the model."],
    drawings: {
      bv_2way: { label: "Tube Connection", src: `${DRAW}/dimensions-2way.jpg`, alt: "2-way ball valve dimension drawing: sizes A to J and panel" },
      bv_2way_npt: { label: "NPT Female Connection", src: `${DRAW}/dimensions-2way.jpg`, alt: "NPT female 2-way ball valve dimension drawing: sizes A to J and panel" },
      bv_3way: { label: "Tube Connection", src: `${DRAW}/dimensions-3way.jpg`, alt: "3-way ball valve dimension drawing: sizes A to J and panel" },
      bv_3way_npt: { label: "NPT Female Connection", src: `${DRAW}/dimensions-3way.jpg`, alt: "NPT female 3-way ball valve dimension drawing: sizes A to J and panel" },
    },
    photos: { "2-way": `${PHOTO}/2-way.jpg`, "3-way": `${PHOTO}/3-way.jpg` },
    ports: PORT_TYPES,
    portDrawings: "https://hiflux.net/pdf/ballvalve_en.pdf#page=9",
    rows: BALL_VALVE_DIMENSIONS,
  },
  structure: BALL_VALVE_STRUCTURE,
  faq: BALL_VALVE_FAQ,
};
