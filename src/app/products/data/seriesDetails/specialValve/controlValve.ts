import type { DimensionRow, SeriesDetails } from "../types";
import { CERTIFICATES_FAQ, DRAW, MATERIAL, MATERIALS_FAQ, NO_CAD_FAQ, PHOTO, STRUCT } from "./shared";

const VALVE_TYPE = "Control Valve";

// HIFLUX's table (catalogue p. 36 = hiflux.net conv03sub / conv07sub.html; orifice 9 mm there).
// Only D differs between the pipe sizes.
const dims = (D: string) => ({ A: "136", B: "80", C: "30", D, E: "110", F: "166.6", G: "171", H: "448", I: "219" });
const MODELS = [
  { pn: "CON03CS15-S", psi: "3,000", pipe: "15A", D: "21.4" },
  { pn: "CON03CS25-S", psi: "3,000", pipe: "25A", D: "33.4" },
  { pn: "CON07CS15-S", psi: "7,500", pipe: "15A", D: "21.4" },
];

const rows: DimensionRow[] = MODELS.map((m) => ({
  partNumber: m.pn,
  match: { "Valve Type": VALVE_TYPE, "Pressure Rating": `${m.psi} psi`, Size: m.pipe },
  drawing: "con",
  photo: "con",
  size: { port: "Welded", orifice: "9", dims: dims(m.D) },
}));

/** Control valve (special valves series): an air-worked valve whose positioner sets the flow from an electric signal. */
export const CONTROL_VALVE: SeriesDetails = {
  partNumber: {
    example: "CON03CS15-S",
    segments: [
      { label: "Product", code: "CON", options: [{ code: "CON", meaning: "Control valve" }] },
      { label: "Pressure", code: "03", options: [{ code: "03", meaning: "3,000 psi" }, { code: "07", meaning: "7,500 psi" }] },
      { label: "Type", code: "C", options: [{ code: "C", meaning: "Normally closed" }, { code: "O", meaning: "Normally open (on request)" }] },
      MATERIAL,
      { label: "Pipe Size", code: "15", options: [{ code: "15", meaning: "15A" }, { code: "25", meaning: "25A (3,000 psi)" }] },
      { label: "Body Type", code: "-S", options: [{ code: "-S", meaning: "Straight" }] },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for each control valve. Click a part number to configure that model.",
    tabOption: "Valve Type",
    tabs: [{ value: VALVE_TYPE, label: "Control Valve" }],
    filterOption: "Pressure Rating",
    sizeOption: "Size",
    portLabel: "Connection",
    collapseShared: true,
    legend: ["H: Overall height", "I: Overall width"],
    notes: ["All dimensions are for reference only and may differ from the actual size (HIFLUX).", "Pipe sizes are given as nominal bore: 15A is 1/2\", 25A is 1\"."],
    drawings: { con: { src: `${DRAW}/dimensions-control-valve.png`, alt: "Control valve dimension drawing: body sizes A to E and overall sizes F to I" } },
    photos: { con: `${PHOTO}/control-valve-with-positioner.webp` },
    start: { "Valve Type": VALVE_TYPE },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's cutaway with its part numbers (catalogue p. 36).",
    tabOption: "Valve Type",
    drawings: [
      {
        value: "",
        label: "Control Valve",
        src: `${STRUCT}/cutaway-control-valve.png`,
        alt: "Control valve cutaway with parts 1 to 10: spring housing, spring, nut, connecting rod, support bar, positioner, stem seal gland, bracket, stem and valve body",
        parts: [
          { name: "Spring Housing", text: "The actuator on top, worked by air at 5 kgf/cm² or more." },
          { name: "Spring", text: "Holds the valve closed until air pressure moves the stem." },
          { name: "Nut", text: "On the actuator housing." },
          { name: "Connecting Rod", text: "Joins the actuator to the valve stem." },
          { name: "Support Bar", text: "Holds the actuator above the valve body." },
          { name: "Positioner", text: "Takes the electric control signal and sets the stem's position." },
          { name: "Stem Seal Gland", text: "Packing designed for reliable sealing round the stem." },
          { name: "Bracket", text: "Mounts the positioner." },
          { name: "Stem", text: "Non-rotating; its position sets how far the orifice is open, so it controls the flow. Seats metal to metal." },
          { name: "Valve Body", text: "Cold-worked stainless steel, welded into the pipe." },
        ],
      },
    ],
  },
  faq: {
    title: "Control Valve Questions",
    items: [
      {
        q: "How does a control valve work?",
        a: "An electric signal goes to the positioner, which moves the stem. That changes how far the orifice is open, so the valve controls the flow automatically to suit the process.",
        icon: "help",
      },
      {
        q: "What does it need to run?",
        a: "An air supply of at least 5 kgf/cm² for the actuator, and the electric control signal for the positioner. It can go anywhere with an air supply.",
        icon: "help",
      },
      {
        q: "How do I choose the model?",
        a: "By pressure and pipe size: CON03CS15-S (3,000 psi, 15A), CON03CS25-S (3,000 psi, 25A) or CON07CS15-S (7,500 psi, 15A).",
        icon: "body",
      },
      {
        q: "How is it connected?",
        a: "It is a welding type valve: the body is welded into a 15A (1/2\") or 25A (1\") pipe.",
        icon: "connection",
      },
      MATERIALS_FAQ,
      NO_CAD_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
