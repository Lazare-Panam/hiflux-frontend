import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { atexFaq, BLOB, CAD_FAQ, cadFor, CATALOGUE, CERTIFICATES_FAQ, DRAW, MATERIAL, MATERIALS_FAQ, PRODUCT, STRUCT, whereFaq } from "./shared";

const VALVE_TYPE = "Relief Valve - Field Adjustable";

// HIFLUX's two set ranges (catalogue pp. 23–24 = hiflux.net rv10asub / rv20asub).
const RANGES = {
  "10": { range: "1,000 – 10,000", port: '1/4" NPT', dims: { A: "38", B: "21", C: "43.1", D: "112.5", E: "158", F: "180.1", G: "28" } },
  "20": { range: "10,000 – 20,000", port: "H2004", dims: { A: "49.5", B: "21", C: "43.1", D: "120", E: "165.5", F: "187.6", G: "28" } },
};

// The API can't tell these four apart (RV10FAS04 has no pressure, and -1 / -2
// share every option: docs/BACKEND-HANDOVER.md A28), so the rows can't pick a
// model; their part numbers link to the model pages instead.
const rows: DimensionRow[] = (["10", "20"] as const).flatMap((psi) =>
  (["1", "2"] as const).map((inlets) => {
    const partNumber = `RV${psi}FAS04-${inlets}`;
    const r = RANGES[psi];
    return {
      partNumber,
      match: { "Valve Type": VALVE_TYPE, Service: "Water", Inlets: inlets === "1" ? "1 Inlet" : "2 Inlets" },
      photo: "fa",
      drawing: "fa",
      size: { port: r.port, outlet: '1/4" NPT', range: r.range, cv: "0.12", orifice: "1.8", dims: r.dims },
      cad: cadFor(partNumber),
      configurable: false,
    };
  }),
);

/**
 * Relief valve, field adjustable (RV10FAS04 / RV20FAS04, -1 or -2 inlets):
 * the set pressure is changed on site with the socket set screw under the cap.
 */
export const RELIEF_VALVE_FIELD_ADJUSTABLE: SeriesDetails = {
  partNumber: {
    example: "RV20FAS04-2",
    segments: [
      PRODUCT,
      {
        label: "Set Range",
        code: "20",
        options: [
          { code: "10", meaning: "1,000 – 10,000 psi" },
          { code: "20", meaning: "10,000 – 20,000 psi" },
        ],
      },
      { label: "Type", code: "FA", options: [{ code: "FA", meaning: "Field adjustable" }] },
      MATERIAL,
      { label: "Inlet", code: "04", options: [{ code: "04", meaning: '1/4" (1/4" NPT on RV10, H2004 on RV20)' }] },
      {
        label: "Inlets",
        code: "-2",
        options: [
          { code: "-1", meaning: "1 inlet" },
          { code: "-2", meaning: "2 inlets" },
        ],
      },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for the 1 and 2 inlet types, with CAD files. Click a part number for its model page.",
    tabOption: "Valve Type",
    tabs: [{ value: VALVE_TYPE, label: "Field Adjustable" }],
    filterOption: "Service",
    sizeOption: "Inlets",
    portLabel: "Inlet",
    collapseShared: true,
    legend: [
      "A: Width across the inlet ports",
      "B: Inlet centre line to the body's lower shoulder",
      "C: Inlet centre line to the outlet end",
      "D: Shoulder to top of housing",
      "E: Shoulder to top of cap",
      "F: Overall height",
      "G: Cap width",
    ],
    notes: [
      "All dimensions are for reference only and may differ from the actual size (HIFLUX).",
      "The 2 inlet type has a second inlet port of the same size opposite the first.",
    ],
    drawings: {
      fa: { src: `${DRAW}/sizes-field-adjustable.png`, alt: "Field adjustable relief valve dimension drawing: 1 inlet and 2 inlet types, sizes A to G" },
    },
    ports: PORT_TYPES,
    portDrawings: `${CATALOGUE}#page=14`,
    photos: { fa: `${BLOB}/Products/01-hiflux-products/relief-valve-adjustable.webp` },
    start: { "Valve Type": VALVE_TYPE, Service: "Water" },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's cutaway with its parts and materials (catalogue p. 23).",
    tabOption: "Valve Type",
    drawings: [
      {
        value: "",
        label: "Field Adjustable",
        src: `${STRUCT}/cutaway-field-adjustable.png`,
        alt: "Field adjustable relief valve cutaway with parts 1 to 16 and a close-up of the seat",
        parts: [
          { name: "Cap", text: "Aluminium (AL6061) cover over the adjusting screw." },
          { name: "Socket Set Screw", text: "Turned with a hex key to set the pressure (SCM435 steel)." },
          { name: "Nut", text: "Sits on the set screw, 304 stainless steel." },
          { name: "Housing 1", text: "Upper housing around the spring, 304 stainless steel." },
          { name: "Spring Guide 1", text: "Top of the spring, 304 stainless steel." },
          { name: "Spring", text: "Carbon steel. Its force, set by the screw, holds the stem on the seat." },
          { name: "Spring Guide 2", text: "Bottom of the spring, 304 stainless steel." },
          { name: "Housing 2", text: "Lower housing with the inlet port (two on the -2 type), cold worked 316 stainless steel." },
          { name: "Seat Gland", text: "Holds the seat in place; the outlet port is in its lower end. Cold worked 316 stainless steel." },
          { name: "STS Seal", text: "Stainless steel (316, cold worked) seal around the stem." },
          { name: "O-ring", text: "Viton O-ring sealing the stem." },
          { name: "Seal", text: "Teflon (PTFE) packing around the stem." },
          { name: "Stem Guide", text: "Keeps the stem centred, cold worked 316 stainless steel." },
          { name: "Stem", text: "STS630 / 660 stainless steel. Lifts off the seat when the inlet pressure beats the spring." },
          { name: "Seat", text: "PEEK. The stem seals on it, so the valve shuts off without leaking." },
          { name: "Gland O-ring", text: "Viton, seals the seat gland in the housing (HIFLUX's second O-ring, 16)." },
        ],
        handle: [
          {
            title: "How It Opens And Closes",
            src: `${STRUCT}/close-open-field-adjustable.png`,
            alt: "Field adjustable relief valve closed and open: inlet pressure pushing the stem up off the seat",
            text: "HIFLUX's close and open views (catalogue p. 24).",
            maxWidth: 480,
            steps: [
              "Closed: the spring's force is greater than the pressure on the stem, so the stem stays on the seat.",
              "Open: when the inlet pressure on the stem is greater than the spring's force, it pushes the stem up and the valve vents through the outlet.",
              "When the pressure falls back below the set pressure, the spring closes the valve again.",
            ],
          },
          {
            title: "Setting The Pressure",
            src: `${STRUCT}/set-pressure-field-adjustable.jpg`,
            alt: "Turning the socket set screw: right raises the set pressure, left lowers it",
            text: "Take off the cap and turn the socket set screw with a hex key: 5 mm on RV10FAS04, 6 mm on RV20FAS04. HIFLUX's guide to the spring compression for each set pressure:",
            maxWidth: 360,
            steps: [
              "Turn right to raise the set pressure, left to lower it. Tolerance ±8%.",
              "RV10FAS04: 4,000 psi at 1.92 mm, 8,000 psi at 3.84 mm.",
              "RV20FAS04: 12,000 psi at 5.76 mm, 16,000 psi at 7.68 mm, 20,000 psi at 9.06 mm.",
              "The pressure at the inlet, where the flow starts, is what the valve opens at.",
            ],
          },
          {
            title: "Top Options",
            src: `${STRUCT}/handle-options.jpg`,
            alt: "Three tops: 1 cap, 2 hex knob, 3 handle",
            text: "The valve comes with a cap as standard. HIFLUX also fits a hex knob or a handle for adjusting by hand: ask us when you order.",
            maxWidth: 450,
            steps: ["Cap (standard).", "Hex knob.", "Handle."],
          },
        ],
      },
    ],
  },
  faq: {
    title: "Field Adjustable Relief Valve Questions",
    items: [
      {
        q: "How do I set the pressure?",
        a: "Take off the cap and turn the socket set screw on top with a hex key (5 mm on RV10FAS04, 6 mm on RV20FAS04): right raises the set pressure, left lowers it. The Inside The Valve section has HIFLUX's table of spring compression for each set pressure. Tolerance ±8%.",
        icon: "help",
      },
      {
        q: "Which model do I need?",
        a: "RV10FAS04 sets from 1,000 to 10,000 psi with a 1/4\" NPT inlet; RV20FAS04 sets from 10,000 to 20,000 psi with an H2004 (1/4\", 7/16\"-20 UNF cone and thread) inlet. Add -1 for one inlet port or -2 for two. The outlet is 1/4\" NPT on all four.",
        icon: "body",
      },
      {
        q: "What does 1 inlet or 2 inlets mean?",
        a: "The -2 type (HIFLUX's 2 inlet type) has a second inlet port opposite the first. Everything else, sizes included, is the same as the -1.",
        icon: "connection",
      },
      {
        q: "How does it work?",
        a: "The spring holds the stem on its PEEK seat. When the pressure on the stem is greater than the spring's force, it lifts and the valve vents through the outlet; when the pressure falls below the set pressure, it closes again.",
        icon: "help",
      },
      ...whereFaq(),
      {
        q: "What liquids and temperatures is it for?",
        a: "HIFLUX makes it for water. It lists −20 to 160°C, and −20 to 65°C for a nylon version: ask us which applies to your order. Orifice 1.8 mm, Cv 0.12, PEEK seat, Viton O-rings.",
        icon: "material",
      },
      {
        q: "Can I get a knob or handle instead of the cap?",
        a: "Yes. The cap is standard; HIFLUX also fits a hex knob or a handle. Ask us when you order.",
        icon: "mount",
      },
      MATERIALS_FAQ,
      atexFaq("0425 ATEX 004599-00"),
      CAD_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
