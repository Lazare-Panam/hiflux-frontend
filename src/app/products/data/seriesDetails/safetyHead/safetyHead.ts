import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { BURST, CATALOGUE, CERTIFICATES_FAQ, CHOOSING_FAQ, cutaway, IMG, REPLACE_FAQ } from "./shared";

// The five safety heads we sell (API, Type "Safety Head"), sizes from HIFLUX's
// table (catalogue p. 18 = hiflux.net sh11sub / sh60sub). HIFLUX publishes
// no CAD for them (only SH15S02, which we don't sell).
const MODELS = [
  { pn: "SH15S04", psi: "15,000", tube: '1/4"', port: "H1504", orifice: "3.2", A: "81.3", HEX: "25.4" },
  { pn: "SH15S06", psi: "15,000", tube: '3/8"', port: "H1506", orifice: "5", A: "81.3", HEX: "25.4" },
  { pn: "SH60S04", psi: "60,000", tube: '1/4"', port: "H6004", orifice: "2.4", A: "81.3", HEX: "25.4" },
  { pn: "SH60S06", psi: "60,000", tube: '3/8"', port: "H6006", orifice: "3.2", A: "81.3", HEX: "25.4" },
  { pn: "SH60S09", psi: "60,000", tube: '9/16"', port: "H6009", orifice: "4.8", A: "84.5", HEX: "36" },
];

const rows: DimensionRow[] = MODELS.map((m) => ({
  partNumber: m.pn,
  match: { Type: "Safety Head", "Pressure Rating": `${m.psi} psi`, "Tube Size": m.tube },
  drawing: "sh",
  size: { port: m.port, outlet: '3/8" NPT', orifice: m.orifice, dims: { A: m.A, HEX: m.HEX } },
}));

/**
 * Safety head (series acc-ultra-150k, Type "Safety Head"): the housing that
 * holds a rupture disc and vents the line when the disc bursts.
 */
export const SAFETY_HEAD: SeriesDetails = {
  partNumber: {
    example: "SH60S04",
    segments: [
      { label: "Product", code: "SH", options: [{ code: "SH", meaning: "Safety head" }] },
      {
        label: "Pressure",
        code: "60",
        options: [
          { code: "10", meaning: "10,000 psi (1/2\" only, on request)" },
          { code: "15", meaning: "15,000 psi" },
          { code: "20", meaning: "20,000 psi (on request)" },
          { code: "60", meaning: "60,000 psi" },
        ],
      },
      { label: "Material", code: "S", options: [{ code: "S", meaning: "316 stainless steel" }] },
      {
        label: "Tube Size",
        code: "04",
        options: [
          { code: "02", meaning: '1/8" (15,000 psi, on request)' },
          { code: "04", meaning: '1/4"' },
          { code: "06", meaning: '3/8"' },
          { code: "08", meaning: '1/2" (10,000 psi, on request)' },
          { code: "09", meaning: '9/16"' },
          { code: "12", meaning: '3/4" (20,000 psi, on request)' },
          { code: "16", meaning: '1" (20,000 psi, on request)' },
        ],
      },
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for each safety head. Click a part number to configure that model.",
    tabOption: "Type",
    tabs: [{ value: "Safety Head", label: "Safety Head" }],
    filterOption: "Pressure Rating",
    sizeOption: "Tube Size",
    portLabel: "Inlet",
    legend: ["A: Overall length", "HEX: Body hex, across the flats"],
    notes: [
      "All dimensions are for reference only and may differ from the actual size (HIFLUX).",
      "The rupture disc is sold separately; the gland and sleeve (15,000 psi) or gland and collar (60,000 psi) for the inlet come with the head.",
    ],
    drawings: { sh: { src: `${IMG}/drawings/dimensions.png`, alt: "Safety head dimension drawing: overall length A and body hex" } },
    ports: PORT_TYPES,
    portDrawings: `${CATALOGUE}#page=7`,
    start: { Type: "Safety Head" },
    rows,
  },
  structure: {
    title: "Inside The Safety Head",
    sub: "HIFLUX's cutaway with its part numbers (catalogue p. 18).",
    tabOption: "Type",
    drawings: [cutaway(false)],
  },
  faq: {
    title: "Safety Head Questions",
    items: [
      {
        q: "What does a safety head do?",
        a: "It holds a rupture disc in the line. If the pressure in the system or vessel rises above the disc's burst pressure, the disc bursts and the head releases the pressure quickly through its outlet, protecting the equipment from damage or explosion. It is sealed and leak-free until then.",
        icon: "help",
      },
      {
        q: "Is the rupture disc included?",
        a: "No. The disc is bought separately, for the burst pressure you need: you'll find it under Rupture Disc on this page. Tell us the burst pressure when you order.",
        icon: "quote",
      },
      {
        q: "Which disc fits which head?",
        a: `HIFLUX matches them by pressure: discs of ${BURST.low} fit the 15,000 psi heads; ${BURST.medium} the 20,000 psi heads; ${BURST.high} the 60,000 psi heads. Disc tolerance is ±10%.`,
        icon: "body",
      },
      {
        q: "What are the connections?",
        a: "The inlet is HIFLUX's high pressure port for the head: H1504 or H1506 (sleeve type) on the 15,000 psi heads, H6004, H6006 or H6009 (cone and thread) on the 60,000 psi heads, with the gland and sleeve or collar included. The outlet is 3/8\" NPT, for a vent line.",
        icon: "connection",
      },
      {
        q: "Are other sizes available?",
        a: "HIFLUX also makes a 1/8\" 15,000 psi head (SH15S02), a 1/2\" 10,000 psi head (SH10S08) and 20,000 psi heads for 1/4\" to 1\" tube. Ask us for them.",
        icon: "quote",
      },
      CHOOSING_FAQ,
      REPLACE_FAQ,
      {
        q: "What is it made of?",
        a: "316 stainless steel. HIFLUX can make its parts in other materials such as Hastelloy, Inconel, titanium or nickel on request; ask us with your fluid and pressure.",
        icon: "material",
      },
      CERTIFICATES_FAQ,
    ],
  },
};
