import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { atexFaq, CAD_FAQ, cadFor, CATALOGUE, CERTIFICATES_FAQ, DRAW, IMG, MATERIAL, MATERIALS_FAQ, PRODUCT, STRUCT, whereFaq } from "./shared";

const VALVE_TYPE = "Relief Valve - Proportional";

// HIFLUX's two models (catalogue p. 26 = hiflux.net rv15psub / rv20psub): the
// same body, only the inlet and I differ. Picked in the configurator by Size.
const MODELS = [
  { partNumber: "RV15PPS08N", size: '1/2"', port: '1/2" NPT', range: "1,000 – 15,000", I: "28" },
  { partNumber: "RV20PPS09", size: '9/16"', port: "H2009", range: "1,000 – 20,000", I: "28.2" },
];

const rows: DimensionRow[] = MODELS.map((m) => ({
  partNumber: m.partNumber,
  match: { "Valve Type": VALVE_TYPE, Service: "Water And Gas", Size: m.size },
  photo: "pp",
  drawing: "pp",
  size: {
    port: m.port,
    outlet: '1/2" NPT',
    range: m.range,
    orifice: "6.3",
    block: "44",
    dims: { A: "60", B: "40", C: "68.2", D: "130", E: "175.5", F: "203.7", G: "7", H: "55", I: m.I, J: "7", K: "75", L: "25" },
  },
  cad: cadFor(m.partNumber),
}));

/**
 * Relief valve, proportional type (RV15PPS08N, RV20PPS09): opens gradually
 * as the pressure rises, so the flow it vents grows with the pressure.
 */
export const RELIEF_VALVE_PROPORTIONAL: SeriesDetails = {
  partNumber: {
    example: "RV15PPS08N",
    segments: [
      PRODUCT,
      {
        label: "Set Range",
        code: "15",
        options: [
          { code: "15", meaning: "1,000 – 15,000 psi" },
          { code: "20", meaning: "1,000 – 20,000 psi" },
        ],
      },
      { label: "Type", code: "PP", options: [{ code: "PP", meaning: "Proportional" }] },
      MATERIAL,
      {
        label: "Inlet",
        code: "08",
        options: [
          { code: "08", meaning: '1/2"' },
          { code: "09", meaning: '9/16" (H2009)' },
        ],
      },
      { label: "Inlet Port", code: "N", options: [{ code: "N", meaning: "NPT inlet (left off on the H2009 model)" }] },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for both models, with CAD files. Click a part number to configure that model.",
    tabOption: "Valve Type",
    tabs: [{ value: VALVE_TYPE, label: "Proportional" }],
    filterOption: "Service",
    sizeOption: "Size",
    portLabel: "Inlet",
    collapseShared: true,
    legend: [
      "A: Block width",
      "B: Block bottom to outlet centre line",
      "C: Inlet end to outlet centre line",
      "D: Block bottom to top of housing",
      "E: Block bottom to top of cap",
      "F: Overall height",
      "G: Mounting holes from the block's side",
      "H: Between the mounting holes",
      "I: Inlet connector below the block",
      "J: Mounting hole",
      "K: Block height",
      "L: Block side to inlet centre line",
      "Block: Body thickness",
    ],
    notes: ["All dimensions are for reference only and may differ from the actual size (HIFLUX)."],
    drawings: {
      pp: { src: `${DRAW}/dimensions-proportional.png`, alt: "Proportional relief valve dimension drawing: sizes A to L, inlet and outlet" },
    },
    ports: PORT_TYPES,
    portDrawings: `${CATALOGUE}#page=14`,
    // HIFLUX's catalogue photo of RV20PPS09 (p. 25); RV15PPS08N looks the same but for its inlet.
    photos: { pp: `${IMG}/photos/proportional-rv20pps09.png` },
    start: { "Valve Type": VALVE_TYPE, Service: "Water And Gas" },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's cutaway with its parts and materials (catalogue p. 25).",
    tabOption: "Valve Type",
    drawings: [
      {
        value: "",
        label: "Proportional",
        src: `${STRUCT}/cutaway-proportional.png`,
        alt: "Proportional relief valve cutaway with parts 1 to 10, springs, Viton O-rings and the 44 mm block",
        parts: [
          { name: "Cap", text: "Aluminium (AL6061) cover over the adjusting screw." },
          { name: "STS Nut", text: "Stainless steel (304) nut under the cap." },
          { name: "Spring Guide 1", text: "Top of the springs, 304 stainless steel." },
          { name: "Housing", text: "Holds the springs, 304 stainless steel." },
          { name: "Body", text: "The 44 mm thick block with the 1/2\" NPT outlet and two mounting holes, cold worked 316 stainless steel." },
          { name: "Spring Guide 2", text: "Bottom of the springs, 304 stainless steel." },
          { name: "Stem", text: "STS630 stainless steel. Rises further as the pressure rises, so the valve opens gradually. Sealed by Viton O-rings (P7 and AN027)." },
          { name: "Seat", text: "PEEK, for a stable seal." },
          { name: "Stem Guide", text: "Keeps the stem centred, cold worked 316 stainless steel." },
          { name: "Bottom Connector", text: "The inlet: 1/2\" NPT (RV15PPS08N) or H2009 (9/16\", RV20PPS09). Other connections can be fitted with an adapter. Cold worked 316 stainless steel." },
        ],
        handle: {
          title: "Setting The Pressure",
          src: `${STRUCT}/set-pressure-proportional.png`,
          alt: "Turning the adjusting screw: right raises the set pressure, left lowers it",
          text: "HIFLUX supplies the valve set to your pressure, with a sealing tag. To change it, take off the cap and turn the adjusting screw with a 6 mm hex key:",
          maxWidth: 400,
          steps: [
            "Turn right to raise the set pressure, left to lower it.",
            "The pressure at the inlet, where the flow starts, is what the valve opens at.",
            "Tolerance ±8%.",
          ],
        },
      },
    ],
  },
  faq: {
    title: "Proportional Relief Valve Questions",
    items: [
      {
        q: "What does proportional mean?",
        a: "It opens gradually as the system pressure rises, so the flow it vents grows with the pressure. That suits systems with a high flow rate, or where the pressure can rise suddenly and fast.",
        icon: "help",
      },
      {
        q: "Which model do I need?",
        a: "RV15PPS08N sets from 1,000 to 15,000 psi with a 1/2\" NPT inlet; RV20PPS09 sets from 1,000 to 20,000 psi with an H2009 (9/16\", 13/16\"-16 N cone and thread) inlet. Both have a 1/2\" NPT outlet, a 6.3 mm orifice and the same body.",
        icon: "body",
      },
      {
        q: "Is it set before delivery?",
        a: "Yes. HIFLUX sets it to your pressure and fits a sealing tag, so tell us the set pressure when you order. It can be reset with a 6 mm hex key (right raises it, left lowers it), but HIFLUX's warranty service doesn't cover a valve whose tag is damaged or removed.",
        icon: "help",
      },
      ...whereFaq(true),
      {
        q: "What liquids, gases and temperatures is it for?",
        a: "HIFLUX rates it for water and gas, −20 to 160°C, with a PEEK seat and Viton O-rings.",
        icon: "material",
      },
      {
        q: "Is there a version for hydrogen or other gases?",
        a: "HIFLUX also makes a proportional gas relief valve (KCG-RV and KCH-RV, set ranges to 18,000 and 29,000 psi, ±3%), with an STR660 stem for hydrogen and STS630 for other gases, tested to the Korea Gas Safety Corporation's KGS AA319. It isn't in our online range: ask us.",
        icon: "quote",
      },
      MATERIALS_FAQ,
      atexFaq("0425 ATEX 004600-00"),
      CAD_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
