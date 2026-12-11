import type { SeriesDetails } from "../types";
import { AIR_OPERATED_VALVE_DIMENSIONS } from "./dimensions";
import { AIR_OPERATED_VALVE_STRUCTURE } from "./structure";
import { AIR_OPERATED_VALVE_FAQ } from "./faq";
import { PORT_TYPES } from "../ports";

const BLOB = "https://pblol2.blob.core.windows.net/hiflux";
const IMG = `${BLOB}/air-operated-valve`;
const PHOTO = `${IMG}/photos`;
const DRAW = `${IMG}/drawings`;
// The lower body is the needle valve's (HIFLUX catalogue aov_en.pdf p. 30), so the flows are the same.
const FLOW = `${BLOB}/Products/02-cutaways-and-diagrams`;
// HIFLUX's large catalogue shot of AOV60CS04-S (straight, 60,000 psi).
const HD_60_STRAIGHT = `${BLOB}/Products/01-hiflux-products/air-operated-valve-normally-closed.webp`;

// HIFLUX's photo per pressure page and body type (hiflux.net aov_nc*sub.html):
// its "11" page is the 10,000 / 15,000 psi one. 15,000 and 20,000 psi have a
// black actuator, 60,000 psi a blue one.
const PRESSURES = { "15": "11", "20": "20", "60": "60" };
const BODY_KEYS = ["ss", "as", "os", "ts"];
const photos: Record<string, string> = Object.fromEntries(
  Object.entries(PRESSURES).flatMap(([psi, file]) => BODY_KEYS.map((b) => [`nc${psi}${b}`, `${PHOTO}/prod_nc${file}${b}.jpg`])),
);
photos.nc60ss = HD_60_STRAIGHT;

const drawing = (file: string, label: string) => ({ src: `${DRAW}/dimensions-${file}.png`, alt: `${label} air operated valve dimension drawing: sizes A to H and actuator diameter ØF` });

/**
 * Air operated valves, normally closed (series aov-nc-60k). Codes follow
 * HIFLUX's numbering (catalogue aov_en.pdf p. 4), limited to the codes our 40
 * part numbers use, plus the normally open type HIFLUX makes (on request).
 * Drawings and the cutaway are rendered from the catalogue's vector art.
 */
export const AIR_OPERATED_VALVE: SeriesDetails = {
  partNumber: {
    example: "AOV60CS04-S",
    segments: [
      { label: "Product", code: "AOV", options: [{ code: "AOV", meaning: "Air operated valve" }] },
      {
        label: "Pressure",
        code: "60",
        options: [
          { code: "10", meaning: "10,000 psi (690 bar)" },
          { code: "15", meaning: "15,000 psi (1,034 bar)" },
          { code: "20", meaning: "20,000 psi (1,380 bar)" },
          { code: "60", meaning: "60,000 psi (4,137 bar)" },
        ],
      },
      {
        label: "Action",
        code: "C",
        options: [
          { code: "C", meaning: "Normally closed" },
          { code: "O", meaning: "Normally open (on request)" },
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
        ],
      },
      {
        label: "Body",
        code: "-S",
        options: [
          { code: "-S", meaning: "Straight" },
          { code: "-A", meaning: "Angle" },
          { code: "-O", meaning: "3-way, 1 on pressure" },
          { code: "-T", meaning: "3-way, 2 on pressure" },
        ],
      },
    ],
  },
  types: {
    option: "Body Type",
    items: [
      {
        value: "Straight",
        code: "-S",
        description: "Inlet and outlet in line, for simple remote shut-off on a straight run.",
        image: `${PHOTO}/prod_nc60ss.jpg`,
        imageRating: "60,000 psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-straight.webp`,
      },
      {
        value: "Angle",
        code: "-A",
        description: "Flow turns 90° inside the body, saving an elbow where the line changes direction.",
        image: `${PHOTO}/prod_nc60as.jpg`,
        imageRating: "60,000 psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-angle.webp`,
      },
      {
        value: "3Way/1on",
        code: "-O",
        description: "One port is on pressure; when the valve opens it feeds both outlets at once.",
        image: `${PHOTO}/prod_nc60os.jpg`,
        imageRating: "60,000 psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-3-way-1-on.webp`,
      },
      {
        value: "3Way/2on",
        code: "-T",
        description: "Two ports stay connected; the valve opens or shuts the third.",
        image: `${PHOTO}/prod_nc60ts.jpg`,
        imageRating: "60,000 psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-3-way-2-on.webp`,
      },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "Drawing and sizes for the model you configure.",
    tabOption: "Body Type",
    tabs: [
      { value: "Straight", label: "Straight" },
      { value: "Angle", label: "Angle" },
      { value: "3Way/1on", label: "3-Way, 1 On" },
      { value: "3Way/2on", label: "3-Way, 2 On" },
    ],
    filterOption: "Pressure Rating",
    // Opens on HIFLUX's large photo of AOV60CS04-S.
    start: { "Body Type": "Straight", "Pressure Rating": "60,000 psi", "Tube Size": '1/4"' },
    sizeOption: "Tube Size",
    legend: [
      "A: Body width",
      "B: Body centre to side",
      "C: Top of body to the left port centre",
      "D: Top of body to the right port centre",
      "E: Body height",
      "ØF: Actuator diameter",
      "G: Top of body to the actuator",
      "H: Overall height, body base to top of actuator",
    ],
    notes: [
      "All dimensions are in millimetres and for reference only; HIFLUX may change them without notice. Cv is the flow coefficient.",
      "HIFLUX notes that the maximum working pressure depends on the actuator and the air pressure supplied, and the actuator may look different from the photos.",
    ],
    drawings: {
      straight: { label: "Tube Connection", ...drawing("straight", "Straight") },
      angle: { label: "Tube Connection", ...drawing("angle", "Angle") },
      "3way_1on": { label: "Tube Connection", ...drawing("3way-1on", "3-way, 1 on pressure") },
      "3way_2on": { label: "Tube Connection", ...drawing("3way-2on", "3-way, 2 on pressure") },
    },
    photos,
    ports: PORT_TYPES,
    portDrawings: "https://hiflux.net/pdf/aov_en.pdf#page=9",
    rows: AIR_OPERATED_VALVE_DIMENSIONS,
  },
  structure: AIR_OPERATED_VALVE_STRUCTURE,
  faq: AIR_OPERATED_VALVE_FAQ,
};
