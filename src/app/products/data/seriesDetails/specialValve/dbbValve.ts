import type { DimensionRow, SeriesDetails } from "../types";
import { PORT_TYPES } from "../ports";
import { CERTIFICATES_FAQ, DRAW, FITTINGS_FAQ, MATERIAL, MATERIALS_FAQ, NO_CAD_FAQ, PHOTO, PORT_PAGES, STRUCT, TUBE, tubeSizes, VEE_STEM } from "./shared";

const VALVE_TYPE = "Double Block and Bleed Valve";

// HIFLUX's table (catalogue p. 34 = hiflux.net dbnv20sub.html); J is the punch (mounting hole) size.
const MODELS = [
  { pn: "DBBV20VS04", tube: '1/4"', port: "H2004", vent: "H2004", orifice: "2.8", dims: { A: "25", B: "67.5", C: "135", D: "40", E: "54", F: "120.07", G: "80", H: "85", I1: "8", I2: "8", J: "7", K: "30", L: "10", M: "17", N: "38", O: "81.3", P: "50", Q: "24" } },
  { pn: "DBBV20VS06", tube: '3/8"', port: "H2006", vent: "H2006", orifice: "3.2", dims: { A: "28", B: "70", C: "140", D: "40", E: "60.5", F: "126.57", G: "80", H: "84", I1: "8", I2: "8", J: "7", K: "30", L: "10", M: "17", N: "38", O: "81.3", P: "50", Q: "30.5" } },
  { pn: "DBBV20VS09", tube: '9/16"', port: "H2009", vent: "H2004", orifice: "7.9", dims: { A: "38.1", B: "95", C: "190", D: "60", E: "76", F: "147.98", G: "100", H: "113.8", I1: "14", I2: "12.7", J: "8", K: "44", L: "14", M: "23.5", N: "45", O: "88.1", P: "50", Q: "32" } },
];

const rows: DimensionRow[] = MODELS.map((m) => ({
  partNumber: m.pn,
  match: { "Valve Type": VALVE_TYPE, "Pressure Rating": "20,000 psi", Size: m.tube },
  drawing: "dbb",
  photo: "dbb",
  size: { port: m.port, outlet: m.vent, orifice: m.orifice, dims: m.dims },
}));

/** Double block and bleed valve (special valves series): two block valves and a vent valve in one body. */
export const DBB_VALVE: SeriesDetails = {
  partNumber: {
    example: "DBBV20VS04",
    segments: [
      { label: "Product", code: "DBBV", options: [{ code: "DBBV", meaning: "Double block and bleed valve" }] },
      { label: "Pressure", code: "20", options: [{ code: "20", meaning: "20,000 psi" }] },
      VEE_STEM,
      MATERIAL,
      tubeSizes("04", [TUBE["04"], TUBE["06"], TUBE["09"]]),
    ],
  },
  dimensions: {
    title: "Dimensions",
    sub: "HIFLUX's drawing and sizes for each double block and bleed valve. Click a part number to configure that model.",
    tabOption: "Valve Type",
    tabs: [{ value: VALVE_TYPE, label: "Double Block And Bleed" }],
    filterOption: "Pressure Rating",
    sizeOption: "Size",
    portLabel: "Port",
    outletLabel: "Vent Port",
    collapseShared: true,
    legend: [
      "A: Body end to the outlet",
      "B: Body end to the vent",
      "C: Body length",
      "E: Body height",
      "F: Height when the valves are fully closed",
      "G: Handle length",
      "H: Between the two stems",
      "J: Mounting hole (punch) size",
      "O: Height to the vent valve handle when fully closed",
      "P: Vent valve handle length",
    ],
    notes: [
      "All dimensions are for reference only and may differ from the actual size (HIFLUX).",
      "The inlet, outlet and plugged ports are the port type shown; the vent port is listed on its own.",
    ],
    drawings: { dbb: { src: `${DRAW}/dimensions-double-block-and-bleed.png`, alt: "Double block and bleed valve dimension drawing: front, end and underside views, sizes A to Q" } },
    ports: PORT_TYPES,
    portDrawings: PORT_PAGES,
    photos: { dbb: `${PHOTO}/double-block-and-bleed-valve.webp` },
    start: { "Valve Type": VALVE_TYPE },
    rows,
  },
  structure: {
    title: "Inside The Valve",
    sub: "HIFLUX's cutaway and flow paths (hiflux.net).",
    tabOption: "Valve Type",
    drawings: [
      {
        value: "",
        label: "Double Block And Bleed Valve",
        src: `${STRUCT}/cutaway-double-block-and-bleed.jpg`,
        wide: true,
        alt: "Double block and bleed valve cutaway: aluminium handles, locking stoppers, stems, glass filled Teflon packing, cold worked 316 body, inlet, plugged, vent and outlet ports, vent valve",
        parts: [
          { name: "Aluminium Handle", text: "One on each block valve's stem." },
          { name: "Locking Stopper", text: "Beside each stem on top of the body." },
          { name: "Stem", text: "Non-rotating stem, so the seat doesn't gall." },
          { name: "Glass Filled Teflon Packing", text: "Packing designed for reliable sealing round each stem." },
          { name: "Metal-To-Metal Sealing", text: "Each stem seals on its seat metal to metal." },
          { name: "Cold Worked SUS316 Body", text: "One block of cold-worked 316 stainless steel for corrosion resistance." },
          { name: "Inlet", text: "Where the line connects." },
          { name: "Plugged", text: "A spare port, plugged as supplied." },
          { name: "Outlet", text: "To the instrument or the next part of the line." },
          { name: "Vent", text: "Opened by the vent valve to bleed the pressure off." },
          { name: "Vent Valve", text: "The third, smaller handle, under the body." },
        ],
        handle: {
          title: "Flow Paths",
          src: `${STRUCT}/flow-double-block-and-bleed.jpg`,
          alt: "Double block and bleed valve, and a see-through view of its flow paths: inlet, plugged, outlet and vent",
          text: "HIFLUX's see-through view of the bores joining the inlet, plugged, outlet and vent ports.",
          maxWidth: 800,
        },
      },
    ],
  },
  faq: {
    title: "Double Block And Bleed Questions",
    items: [
      {
        q: "What is a double block and bleed valve for?",
        a: "It goes on a gas or oil line to check for leaks easily. If there is a leak, you shut off just the leaking side for maintenance. It can also be used to inject chemicals into the line or take samples. HIFLUX lists pressure monitoring, pressure testing, chemical injection, sampling and drain pipe isolation.",
        icon: "help",
      },
      {
        q: "How do I choose the model?",
        a: "By tube size: DBBV20VS04 (1/4\"), DBBV20VS06 (3/8\") or DBBV20VS09 (9/16\"), all rated 20,000 psi. The 9/16\" model has a larger body and a 1/4\" (H2004) vent port.",
        icon: "body",
      },
      {
        q: "What are the connections?",
        a: "HIFLUX's cone and thread ports (H2004, H2006 or H2009), which seal against gas and liquid leaks. The vent port is H2004 or H2006.",
        icon: "connection",
      },
      { q: "How is it mounted?", a: "Through the body's mounting holes (size J in the table).", icon: "mount" },
      FITTINGS_FAQ,
      MATERIALS_FAQ,
      NO_CAD_FAQ,
      CERTIFICATES_FAQ,
    ],
  },
};
