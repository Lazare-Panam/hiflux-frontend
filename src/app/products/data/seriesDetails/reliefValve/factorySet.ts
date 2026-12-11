import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { atexFaq, BLOB, CAD_FAQ, cadFor, CATALOGUE, CERTIFICATES_FAQ, DRAW, MATERIAL, MATERIALS_FAQ, PRODUCT, STRUCT, whereFaq } from "./shared";

// Each model's code is the top of its set range; the API's "Pressure Rating"
// is that top ("11,000 psi" for RV11FSS09, set anywhere from 3,000 to 11,000).
// Orifice per model; every other size is the same (catalogue p. 22 = hiflux.net rvsub.html).
const MODELS = [
  { code: "11", range: "3,000 – 11,000", orifice: "6.2" },
  { code: "21", range: "11,000 – 21,000", orifice: "4.5" },
  { code: "30", range: "21,000 – 30,000", orifice: "3.9" },
  { code: "45", range: "30,000 – 45,000", orifice: "3.2" },
  { code: "60", range: "45,000 – 60,000", orifice: "2.6" },
];
const DIMS = { A: "60", B: "25", C: "33.5", D: "75", E: "10", F: "7", G: "7", H: "292.5", I: "323.87" };

const rows: DimensionRow[] = MODELS.map((m) => {
  const partNumber = `RV${m.code}FSS09`;
  return {
    partNumber,
    // "Type" and "Service" only place the rows in the Dimensions section; the configurator's one option is the pressure.
    match: { Type: "Factory Set", Service: "Liquid", "Inlet Size": '9/16"', "Pressure Rating": `${m.code},000 psi` },
    photo: "fs",
    drawing: "fs",
    size: { port: "H6009", outlet: '1/2" NPT', range: m.range, orifice: m.orifice, block: "44", dims: DIMS },
    cad: cadFor(partNumber),
  };
});

/**
 * Relief valve, factory set (series saf-rel-factory-60k): HIFLUX sets it to
 * the customer's pressure and seals it with a pressure tag.
 */
export const RELIEF_VALVE_FACTORY_SET: SeriesDetails = {
  partNumber: {
    example: "RV60FSS09",
    segments: [
      PRODUCT,
      {
        label: "Set Range",
        code: "60",
        options: MODELS.map((m) => ({ code: m.code, meaning: `${m.range} psi` })),
      },
      { label: "Type", code: "FS", options: [{ code: "FS", meaning: "Factory set" }] },
      MATERIAL,
      { label: "Inlet", code: "09", options: [{ code: "09", meaning: '9/16" (H6009)' }] },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for the five set ranges, with CAD files. Click a part number to configure that model.",
    tabOption: "Type",
    tabs: [{ value: "Factory Set", label: "Factory Set" }],
    filterOption: "Service",
    sizeOption: "Inlet Size",
    portLabel: "Inlet",
    collapseShared: true,
    legend: [
      "A: Block width",
      "B: Block side to inlet centre line",
      "C: Block bottom to outlet centre line",
      "D: Block height",
      "E: Mounting holes from the block's top and bottom",
      "F: Mounting holes from the block's side",
      "G: Mounting hole",
      "H: Block bottom to top of cap",
      "I: Overall height",
      "Block: Body thickness",
    ],
    notes: [
      "All dimensions are for reference only and may differ from the actual size (HIFLUX).",
      "Set pressure tolerance ±8%. The smaller orifice of the higher set ranges is HIFLUX's.",
    ],
    drawings: {
      fs: { src: `${DRAW}/sizes-factory-set.png`, alt: "Factory set relief valve dimension drawing: sizes A to I, inlet and outlet" },
    },
    ports: PORT_TYPES,
    portDrawings: `${CATALOGUE}#page=15`,
    photos: { fs: `${BLOB}/Products/01-hiflux-products/relief-valve.webp` },
    start: { Type: "Factory Set", Service: "Liquid" },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's cutaway with its part numbers (catalogue p. 22).",
    tabOption: "Type",
    drawings: [
      {
        value: "",
        label: "Factory Set",
        src: `${STRUCT}/cutaway-factory-set-numbered.png`,
        alt: "Factory set relief valve cutaway with parts 1 to 11",
        parts: [
          { name: "Cap", text: "Covers the setting. HIFLUX sets the valve before shipping and seals it with a pressure tag." },
          { name: "Lock Nut", text: "Locks the setting in place." },
          { name: "Spring Cap", text: "Holds the top of the spring." },
          { name: "Housing", text: "Holds the spring and screws into the body." },
          { name: "Body", text: "The 316 stainless steel block, 44 mm thick: inlet underneath, 1/2\" NPT outlet at the side, two mounting holes." },
          { name: "Spindle", text: "Carries the spring's force down to the plug; it carries the Viton O-ring (11)." },
          { name: "Plug", text: "Held on the seat by the spring. When the inlet pressure beats the spring, it lifts and the valve vents through the outlet." },
          { name: "Seat", text: "The plug seals on it metal to metal. Its orifice is 6.2 mm on the lowest set range down to 2.6 mm on the highest." },
          { name: "Adapter", text: "The H6009 (9/16\") cone and thread inlet. Other connections can be fitted with an adapter." },
          { name: "Spring", text: "Its force sets the pressure the valve opens at." },
          { name: "Viton O-ring", text: "Seals the spindle (HIFLUX: O-ring on the piston)." },
        ],
      },
    ],
  },
  faq: {
    title: "Factory Set Relief Valve Questions",
    items: [
      {
        q: "What does factory set mean?",
        a: "HIFLUX sets the valve to the pressure you ask for before it ships and seals it with a pressure tag, so it can't be changed on site. Tell us your set pressure when you order. HIFLUX's warranty service doesn't cover a valve whose tag is damaged or removed.",
        icon: "help",
      },
      {
        q: "How do I choose the model?",
        a: "Pick the set range that holds your set pressure: RV11FSS09 for 3,000 to 11,000 psi, RV21FSS09 for 11,000 to 21,000, RV30FSS09 for 21,000 to 30,000, RV45FSS09 for 30,000 to 45,000 and RV60FSS09 for 45,000 to 60,000 psi. All five are the same size.",
        icon: "body",
      },
      {
        q: "How does it work?",
        a: "The spring holds the plug on the seat. When the pressure at the inlet rises above the set pressure, it lifts the plug and the valve vents through the outlet; when the pressure falls back below the set pressure, it closes. The set pressure is held to ±8%.",
        icon: "help",
      },
      ...whereFaq(),
      {
        q: "What are the connections?",
        a: "The inlet is HIFLUX's H6009 port: 9/16\" tube, 1-1/8\"-12 UNF cone and thread. The outlet is 1/2\" NPT. Other connections can be fitted with an adapter.",
        icon: "connection",
      },
      {
        q: "What liquids and temperatures is it for?",
        a: "HIFLUX makes it for liquid (water) service, up to 160°C. The piston O-ring is Viton. For gas, look at the proportional relief valve, which HIFLUX rates for water and gas.",
        icon: "material",
      },
      MATERIALS_FAQ,
      atexFaq("0425 ATEX 004598-00"),
      CAD_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
