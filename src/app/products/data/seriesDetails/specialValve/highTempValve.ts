import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { CERTIFICATES_FAQ, DRAW, FITTINGS_FAQ, MATERIAL, MATERIALS_FAQ, NO_CAD_FAQ, PHOTO, PORT_PAGES, STRUCT, TUBE, tubeSizes } from "./shared";

const VALVE_TYPE = "High Temperature Valve";

// HIFLUX's table (catalogue p. 35 = hiflux.net hv20sub.html, straight body; the
// angle and 3-way bodies there have no sizes yet). We sell the three straight ones.
// Letters in HIFLUX's table order; only C differs between the 1/4" and 3/8".
const small = (C: string) => ({ A: "50", B: "25", C, D: "40", D1: "30", E: "50", F: "80", G: "28", G1: "6", H: "211", M: "16.7", N: "9.7" });
const MODELS = [
  { pn: "HV20S04-S", tube: '1/4"', port: "H2004", orifice: "2.8", block: "20", dims: small("11") },
  { pn: "HV20S06-S", tube: '3/8"', port: "H2006", orifice: "5.2", block: "20", dims: small("13") },
  { pn: "HV20S09-S", tube: '9/16"', port: "H2009", orifice: "9.1", block: "25", dims: { A: "63", B: "31.5", C: "16", D: "60", D1: "44", E: "73", F: "80", G: "32", G1: "8", H: "235", M: "17.6", N: "12.7" } },
];

const rows: DimensionRow[] = MODELS.map((m) => ({
  partNumber: m.pn,
  match: { "Valve Type": VALVE_TYPE, "Pressure Rating": "20,000 psi", Size: m.tube },
  drawing: "hv",
  photo: "hv",
  size: { port: m.port, orifice: m.orifice, block: m.block, dims: m.dims },
}));

/** High temperature valve (special valves series): a needle valve with its packing kept out of the hot zone. */
export const HIGH_TEMP_VALVE: SeriesDetails = {
  partNumber: {
    example: "HV20S04-S",
    segments: [
      { label: "Product", code: "HV", options: [{ code: "HV", meaning: "High temperature valve" }] },
      { label: "Pressure", code: "20", options: [{ code: "20", meaning: "20,000 psi" }] },
      MATERIAL,
      tubeSizes("04", [TUBE["04"], TUBE["06"], TUBE["09"]]),
      {
        label: "Body Type",
        code: "-S",
        options: [
          { code: "-S", meaning: "Straight" },
          { code: "-A", meaning: "Angle (on request)" },
          { code: "-O", meaning: "3-way, 1 on pressure (on request)" },
          { code: "-T", meaning: "3-way, 2 on pressure (on request)" },
        ],
      },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for each high temperature valve. Click a part number to configure that model.",
    tabOption: "Valve Type",
    tabs: [{ value: VALVE_TYPE, label: "High Temperature Valve" }],
    filterOption: "Pressure Rating",
    sizeOption: "Size",
    collapseShared: true,
    legend: [
      "F: Handle length",
      "G: Mounting hole size using the gland (body top)",
      "G1: Mounting hole size using the body (body front)",
      "H: Height when the valve is fully closed",
    ],
    notes: [
      "All dimensions are for reference only and may differ from the actual size (HIFLUX).",
      "Straight body. HIFLUX also makes angle and 3-way bodies, and NPT or PT ports, on request.",
    ],
    drawings: { hv: { src: `${DRAW}/dimensions-high-temperature.png`, alt: "High temperature valve dimension drawing: sizes A to N, handle F and height H" } },
    ports: PORT_TYPES,
    portDrawings: PORT_PAGES,
    photos: { hv: `${PHOTO}/needle-valves-extended-bonnet-high-temperature.webp` },
    start: { "Valve Type": VALVE_TYPE },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's cutaway with its part numbers (catalogue p. 35).",
    tabOption: "Valve Type",
    drawings: [
      {
        value: "",
        label: "High Temperature Valve",
        src: `${STRUCT}/cutaway-high-temperature.png`,
        alt: "High temperature valve cutaway with parts 1 to 10, from the handle and stem down through the finned radiator tube to the valve body",
        parts: [
          { name: "Handle", text: "Tee handle on the stem." },
          { name: "Stem", text: "Non-rotating stem that seals metal to metal, so the seat doesn't gall." },
          { name: "Leak-Proof Packing", text: "Seals the stem. It sits at the top, outside the hot zone." },
          { name: "Fixing Nut", text: "The nut at the top of the radiator tube." },
          { name: "Radiator Tube", text: "Finned tube between the packing and the hot body: the fins give more surface to the air, so less heat reaches the packing." },
          { name: "Anti-Loosening Device", text: "Stops the valve working loose." },
          { name: "Valve Fixing Hole", text: "For mounting the valve (sizes G and G1)." },
          { name: "Connections (Fittings)", text: "The tube ports: HIFLUX's cone and thread ports." },
          { name: "STS Seal", text: "Stainless steel seal inside the body." },
          { name: "Valve Body", text: "Straight body as standard; angle and 3-way bodies on request." },
        ],
      },
    ],
  },
  faq: {
    title: "High Temperature Valve Questions",
    items: [
      {
        q: "How hot can it run?",
        a: "HIFLUX rates it for use up to 500°C (catalogue p. 35), at up to 20,000 psi.",
        icon: "help",
      },
      {
        q: "How does it cope with the heat?",
        a: "The packing is moved out of the hot zone where the fluid flows. A finned radiator tube between them gives more surface to the air, so less heat reaches the packing.",
        icon: "body",
      },
      {
        q: "How do I choose the model?",
        a: "By tube size: HV20S04-S (1/4\"), HV20S06-S (3/8\") or HV20S09-S (9/16\"), all 20,000 psi with a straight body.",
        icon: "body",
      },
      {
        q: "Are other body types available?",
        a: "Yes, on request: HIFLUX also makes it with an angle body (-A) and 3-way bodies with one or two pressure inlets (-O, -T), and with NPT or PT ports. Ask us for a quote.",
        icon: "quote",
      },
      FITTINGS_FAQ,
      MATERIALS_FAQ,
      NO_CAD_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
