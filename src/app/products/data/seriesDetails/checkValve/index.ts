import type { SeriesDetails } from "../types";
import { CHECK_VALVE_DIMENSIONS } from "./dimensions";
import { CHECK_VALVE_STRUCTURE } from "./structure";
import { CHECK_VALVE_FAQ } from "./faq";
import { PORT_TYPES } from "../ports";

const IMG = "https://pblol2.blob.core.windows.net/hiflux/check-valve";
const PHOTO = `${IMG}/photos`;
const DRAW = `${IMG}/drawings`;
// HIFLUX's photo per pressure class and sealing type (hiflux.net spec pages).
// The 15,000 psi tube models use HIFLUX's 10/15,000 psi shots (prod_11*).
const PHOTOS = ["prod_11os", "prod_11bs", "prod_20os", "prod_20bs", "prod_30os", "prod_30bs", "prod_60os", "prod_60bs", "prod_100os", "prod_15no", "prod_15nb"];

/**
 * Check valves (series chk-ultra-100k). Codes follow the HIFLUX numbering
 * table (hiflux.net check valve pages), limited to the codes our check valve
 * part numbers use (the 36 models in the product API).
 */
export const CHECK_VALVE: SeriesDetails = {
  partNumber: {
    example: "CV20OS04",
    segments: [
      { label: "Product", code: "CV", options: [{ code: "CV", meaning: "Check valve" }] },
      {
        label: "Pressure",
        code: "20",
        options: [
          { code: "15", meaning: "15,000 psi" },
          { code: "20", meaning: "20,000 psi" },
          { code: "30", meaning: "30,000 psi" },
          { code: "60", meaning: "60,000 psi" },
          { code: "100", meaning: "100,000 psi" },
          { code: "150", meaning: "150,000 psi" },
          { code: "N", meaning: "NPT female ports, 10,000 or 15,000 psi" },
          { code: "P", meaning: "PT female ports, 10,000 or 15,000 psi, on request" },
        ],
      },
      {
        label: "Sealing",
        code: "O",
        options: [
          { code: "O", meaning: "O-ring type" },
          { code: "B", meaning: "Ball type" },
        ],
      },
      {
        label: "Material",
        code: "S",
        // Only S is in our range; the others are HIFLUX's material codes (catalogue p. 4), made on request.
        options: [
          { code: "S", meaning: "316 stainless steel" },
          { code: "H", meaning: "Hastelloy, on request" },
          { code: "HC", meaning: "Hastelloy C276 wetted parts, on request" },
          { code: "IN", meaning: "Inconel 600, on request" },
          { code: "IN625", meaning: "Inconel 625, on request" },
          { code: "IN825", meaning: "Inconel 825, on request" },
          { code: "NI", meaning: "Nickel 200, on request" },
          { code: "TI", meaning: "Titanium, on request" },
        ],
      },
      {
        label: "Tube Size",
        code: "04",
        options: [
          { code: "02", meaning: '1/8"' },
          { code: "04", meaning: '1/4"' },
          { code: "06", meaning: '3/8"' },
          { code: "08", meaning: '1/2"' },
          { code: "09", meaning: '9/16"' },
          { code: "12", meaning: '3/4"' },
          { code: "16", meaning: '1"' },
        ],
      },
    ],
  },
  types: {
    option: "Sealing Type",
    items: [
      {
        value: "O-Ring",
        code: "O",
        description: "A poppet with an O-ring closes on the seat: a soft, tight seal that is easy to replace. Up to 60,000 psi.",
        image: `${PHOTO}/prod_20os.jpg`,
        imageRating: "20,000 psi",
        flowImage: `${IMG}/structure/o-ring-seal.png`,
      },
      {
        value: "Ball",
        code: "B",
        description: "A hard ball closes on the seat, metal to metal. The only type at 100,000 psi.",
        image: `${PHOTO}/prod_20bs.jpg`,
        imageRating: "20,000 psi",
        flowImage: `${IMG}/structure/ball-seal.png`,
      },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "Drawing and sizes for the model you configure.",
    tabOption: "Sealing Type",
    tabs: [
      { value: "O-Ring", label: "O-Ring" },
      { value: "Ball", label: "Ball" },
    ],
    filterOption: "Pressure Rating",
    start: { "Sealing Type": "O-Ring", "Pressure Rating": "20,000 psi" },
    sizeOption: "Tube Size",
    legend: ["A: Overall length", "HEX: Spanner size across the body's flats", "B–E: Body sizes of the round 100,000 psi model (Ø: diameter)"],
    notes: ["All dimensions are in millimetres and for reference only; HIFLUX may change them without notice."],
    drawings: {
      // HIFLUX's drawings from the catalogue (p. 13, vector art), sharper than hiflux.net's GIFs.
      cv_dm_h: { label: "Tube Connection", src: `${DRAW}/check-valve-dimensions.png`, alt: "Check valve dimension drawing: overall length A and hex size" },
      cv_dm_h_npt: { label: "NPT Female Connection", src: `${DRAW}/check-valve-dimensions.png`, alt: "NPT female check valve dimension drawing: overall length A and hex size" },
      cv_dm_100: { label: "Tube Connection", src: `${DRAW}/check-valve-dimensions-100k.png`, alt: "100,000 psi check valve dimension drawing: length A and body sizes B to E" },
    },
    photos: Object.fromEntries(PHOTOS.map((k) => [k, `${PHOTO}/${k}.jpg`])),
    ports: PORT_TYPES,
    portDrawings: "https://hiflux.net/pdf/checkvalve_en.pdf#page=8",
    rows: CHECK_VALVE_DIMENSIONS,
  },
  structure: CHECK_VALVE_STRUCTURE,
  faq: CHECK_VALVE_FAQ,
};
