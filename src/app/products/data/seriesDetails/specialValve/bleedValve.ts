import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { CAD, CERTIFICATES_FAQ, DRAW, MATERIAL, MATERIALS_FAQ, PHOTO, PORT_PAGES, STRUCT, TUBE, tubeSizes, VEE_STEM } from "./shared";

const VALVE_TYPE = "Bleed Valve";

// HIFLUX's table (catalogue p. 33 = hiflux.net vv20sub.html). A, D and E (hex) are the same on all six.
// HIFLUX publishes CAD for three: BLV20VS04 and BLV20VS09 (2D + 3D), BLV20VS06 (3D only).
const MODELS = [
  { pn: "BLV20VS04", psi: "20,000", tube: '1/4"', port: "H2004", B: "59", C: "78.24", cad: { pdf: `${CAD}/BLV20VS04.pdf`, step: `${CAD}/BLV20VS04.zip` } },
  { pn: "BLV20VS06", psi: "20,000", tube: '3/8"', port: "H2006", B: "63", C: "82.24", cad: { step: `${CAD}/BLV20VS06.zip` } },
  { pn: "BLV20VS09", psi: "20,000", tube: '9/16"', port: "H2009", B: "67", C: "86.24", cad: { pdf: `${CAD}/BLV20VS09.pdf`, step: `${CAD}/BLV20VS09.zip` } },
  { pn: "BLV30VS04", psi: "30,000", tube: '1/4"', port: "H6004", B: "57", C: "76.24" },
  { pn: "BLV30VS06", psi: "30,000", tube: '3/8"', port: "H6006", B: "65.5", C: "84.74" },
  { pn: "BLV30VS09", psi: "30,000", tube: '9/16"', port: "H6009", B: "70", C: "89.24" },
];

// The API gives every bleed valve Size '1/8" NPT' (its outlet), so the configurator
// can't tell the three of a pressure apart (docs/BACKEND-HANDOVER.md A38): the rows
// match on the inlet tube size and aren't clickable; their part numbers open the model pages.
const rows: DimensionRow[] = MODELS.map((m) => ({
  partNumber: m.pn,
  match: { "Valve Type": VALVE_TYPE, "Pressure Rating": `${m.psi} psi`, "Inlet Tube": m.tube },
  drawing: "blv",
  photo: "blv",
  size: { port: m.port, outlet: '1/8" NPT', dims: { A: "33", B: m.B, C: m.C, D: "40", "E (Hex)": "36" } },
  cad: m.cad,
  configurable: false,
}));

/** Bleed valve (special valves series, Valve Type "Bleed Valve"): vents a line before an instrument comes off. */
export const BLEED_VALVE: SeriesDetails = {
  partNumber: {
    example: "BLV20VS04",
    segments: [
      { label: "Product", code: "BLV", options: [{ code: "BLV", meaning: "Bleed valve" }] },
      { label: "Pressure", code: "20", options: [{ code: "20", meaning: "20,000 psi inlet" }, { code: "30", meaning: "30,000 psi inlet" }] },
      VEE_STEM,
      MATERIAL,
      tubeSizes("04", [TUBE["04"], TUBE["06"], TUBE["09"]]),
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for each bleed valve. Click a part number to see that model.",
    tabOption: "Valve Type",
    tabs: [{ value: VALVE_TYPE, label: "Bleed Valve" }],
    filterOption: "Pressure Rating",
    sizeOption: "Inlet Tube",
    portLabel: "Inlet",
    collapseShared: true,
    legend: ["A: Body top to the outlet", "B: Overall height of the body and inlet", "C: Height when the valve is fully closed", "D: Handle length", "E (Hex): Body hex, across the flats"],
    notes: [
      "All dimensions are for reference only and may differ from the actual size (HIFLUX).",
      "The 1/8\" NPT outlet is rated 10,000 psi on every model.",
    ],
    drawings: { blv: { src: `${DRAW}/dimensions-bleed-valve.png`, alt: "Bleed valve dimension drawing: sizes A to E, inlet and outlet ports" } },
    ports: PORT_TYPES,
    portDrawings: PORT_PAGES,
    photos: { blv: `${PHOTO}/bleed-valve.webp` },
    start: { "Valve Type": VALVE_TYPE },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's cutaway with its part numbers (catalogue p. 33).",
    tabOption: "Valve Type",
    drawings: [
      {
        value: "",
        label: "Bleed Valve",
        src: `${STRUCT}/cutaway-bleed-valve.png`,
        alt: "Bleed valve cutaway with parts 1 to 7: handle, back stop screw, stem, Viton O-ring, 1/8 inch NPT out port, screw and in port",
        parts: [
          { name: "Handle", text: "Tee handle: turn it to open the stem and vent the line." },
          { name: "Back Stop Screw", text: "Stops the stem coming out of the body when the valve is opened." },
          { name: "Stem", text: "Seals on its seat metal to metal when closed; lifts to let the line pressure out." },
          { name: "Viton O-ring", text: "Seals the stem in the body." },
          { name: "1/8\" NPT Out Port", text: "The vent outlet, tapped so you can pipe the vented fluid away safely. Rated 10,000 psi." },
          { name: "Screw", text: "The inlet thread: the whole valve is one hex piece that screws straight into the port." },
          { name: "In Port", text: "Takes the line pressure, up to 20,000 or 30,000 psi." },
        ],
      },
    ],
  },
  faq: {
    title: "Bleed Valve Questions",
    items: [
      {
        q: "What is a bleed valve for?",
        a: "It vents a line's pressure to the atmosphere before a device such as a gauge valve is removed, helps when calibrating a control device, and lets you take a small sample.",
        icon: "help",
      },
      {
        q: "How do I choose the model?",
        a: "By the inlet: BLV20 models take 20,000 psi and BLV30 models 30,000 psi, each for 1/4\", 3/8\" or 9/16\" tube ports. The 1/8\" NPT outlet is the same on all six.",
        icon: "body",
      },
      {
        q: "How is it installed?",
        a: "It is one hexagonal piece: screw the inlet into the port (for example on a wellhead gauge valve). The vent outlet is tapped 1/8\" NPT, so you can pipe it away for safe plumbing.",
        icon: "mount",
      },
      {
        q: "Can I buy it from the configurator?",
        a: "Not yet: our product data lists the 1/8\" NPT outlet as every model's size, so the configurator can't tell the tube sizes apart. Click a part number above to open that model, or ask us for a quote.",
        icon: "quote",
      },
      {
        q: "Is there a CAD model?",
        a: "Yes for BLV20VS04 and BLV20VS09 (2D drawing and 3D model) and BLV20VS06 (3D model), in the table above. HIFLUX publishes none for the BLV30 models; ask us and we will request a drawing.",
        icon: "help",
      },
      MATERIALS_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
