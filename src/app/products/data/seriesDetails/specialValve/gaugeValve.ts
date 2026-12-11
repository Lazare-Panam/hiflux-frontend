import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { CERTIFICATES_FAQ, DRAW, FITTINGS_FAQ, MATERIAL, MATERIALS_FAQ, NO_CAD_FAQ, PHOTO, PORT_PAGES, STRUCT, TUBE, tubeSizes, VEE_STEM } from "./shared";

const VALVE_TYPE = "Wellhead Gauge Valve";

// HIFLUX's table (catalogue p. 32 = hiflux.net wv20sub.html); the 1/4" and 3/8" share one body.
const SMALL = { A: "10", B: "50", C: "22.5", D: "80", E: "118.6", F: "25", G: "50", H: "30", I: "51.5", J: "80", K: "25", L: "6.4", M: "6.4", N: "7", O: "51.5" };
const LARGE = { A: "17", B: "50", C: "26.5", D: "80", E: "121", F: "35", G: "70", H: "40", I: "66.5", J: "100", K: "35", L: "9.7", M: "9.7", N: "7", O: "66.5" };
const MODELS = [
  { pn: "GV20VS04", psi: "20,000", tube: '1/4"', port: "H2004", dims: SMALL },
  { pn: "GV20VS06", psi: "20,000", tube: '3/8"', port: "H2006", dims: SMALL },
  { pn: "GV30VS09", psi: "30,000", tube: '9/16"', port: "H6009", dims: LARGE },
];

const rows: DimensionRow[] = MODELS.map((m) => ({
  partNumber: m.pn,
  match: { "Valve Type": VALVE_TYPE, "Pressure Rating": `${m.psi} psi`, Size: m.tube },
  drawing: "gv",
  photo: "gv",
  size: { port: m.port, orifice: "3.2", dims: m.dims },
}));

/** Wellhead gauge valve (special valves series, Valve Type "Wellhead Gauge Valve"): one inlet, three outlets. */
export const GAUGE_VALVE: SeriesDetails = {
  partNumber: {
    example: "GV20VS04",
    segments: [
      { label: "Product", code: "GV", options: [{ code: "GV", meaning: "Wellhead gauge valve" }] },
      { label: "Pressure", code: "20", options: [{ code: "20", meaning: "20,000 psi" }, { code: "30", meaning: "30,000 psi" }] },
      VEE_STEM,
      MATERIAL,
      tubeSizes("04", [TUBE["04"], TUBE["06"], TUBE["09"]]),
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for each wellhead gauge valve. Click a part number to configure that model.",
    tabOption: "Valve Type",
    tabs: [{ value: VALVE_TYPE, label: "Wellhead Gauge Valve" }],
    filterOption: "Pressure Rating",
    sizeOption: "Size",
    collapseShared: true,
    legend: ["B: Block height", "D: Handle length", "E: Height when the valve is fully closed", "G: Block width", "J: Block length", "N: Mounting hole size"],
    notes: ["All dimensions are for reference only and may differ from the actual size (HIFLUX).", "All four ports (one inlet, three outlets) are the same port type."],
    drawings: { gv: { src: `${DRAW}/dimensions-gauge-valve.png`, alt: "Wellhead gauge valve dimension drawing, top and side views: sizes A to O" } },
    ports: PORT_TYPES,
    portDrawings: PORT_PAGES,
    photos: { gv: `${PHOTO}/special-valve-sampling-block.webp` },
    start: { "Valve Type": VALVE_TYPE },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's views: fitted with a bleed valve, and its flow paths (hiflux.net).",
    tabOption: "Valve Type",
    drawings: [
      {
        value: "",
        label: "Wellhead Gauge Valve",
        src: `${STRUCT}/flow-gauge-valve.jpg`,
        alt: "Wellhead gauge valve with a bleed valve fitted, and a see-through view of its flow paths from the in port to the three out ports",
        wide: true,
        parts: [
          { name: "In Port", text: "Takes the line pressure. The valve's stem opens and shuts the in port from the outlets." },
          { name: "Out Port", text: "Three of them, the same port type as the inlet, for a gauge, a bleed valve or another instrument." },
          { name: "Handle", text: "Tee handle on the stem, marked Close and Open with the direction to turn." },
          { name: "Stem", text: "Non-rotating Vee stem that seals metal to metal, so the seat doesn't gall." },
          { name: "Packing", text: "Seals the stem; it sits below the stem threads, away from the fluid on the threads." },
          { name: "Body", text: "Cold-worked 316 stainless steel block, drilled through for mounting (hole size N)." },
        ],
      },
    ],
  },
  faq: {
    title: "Wellhead Gauge Valve Questions",
    items: [
      {
        q: "What is a wellhead gauge valve for?",
        a: "It goes where a line needs sampling or its instruments calibrated. Its one inlet and three outlets take a gauge, a bleed valve or another instrument: with a bleed valve fitted you can take samples, and with the valve shut you can remove an instrument to calibrate it.",
        icon: "help",
      },
      {
        q: "How do I choose the model?",
        a: "By tube size and pressure: GV20VS04 (1/4\") and GV20VS06 (3/8\") are rated 20,000 psi, GV30VS09 (9/16\") 30,000 psi. All three have a 3.2 mm orifice.",
        icon: "body",
      },
      {
        q: "What are the connections?",
        a: "All four ports are HIFLUX's cone and thread ports: H2004, H2006 or H6009, matching the tube size.",
        icon: "connection",
      },
      { q: "Does it go with a bleed valve?", a: "Yes. HIFLUX makes the bleed valve to fit its ports; it is under Bleed Valve on this page.", icon: "connection" },
      FITTINGS_FAQ,
      MATERIALS_FAQ,
      NO_CAD_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
