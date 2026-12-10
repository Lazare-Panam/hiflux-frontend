import type { SeriesDetails } from "../types";
import { NEEDLE_VALVE_DIMENSIONS } from "./dimensions";
import { NEEDLE_VALVE_STRUCTURE } from "./structure";
import { NEEDLE_VALVE_FAQ } from "./faq";
import { PORT_TYPES } from "../ports";

const IMG = "https://pblol2.blob.core.windows.net/hiflux";
const PHOTO = `${IMG}/Needle-valve`;
const FLOW = `${IMG}/Products/02-cutaways-and-diagrams`;
const DRAW = `${IMG}/Needle-valve/drawings`;
const SPEC_PHOTO = `${IMG}/Needle-valve/photos`;
// HIFLUX's photo per pressure class and body type (hiflux.net spec pages).
const SPEC_PHOTOS = ["prod_11ss", "prod_11as", "prod_11os", "prod_11ts", "prod_20ss", "prod_20as", "prod_20os", "prod_20ts", "pro_nv_img5", "prod_30ss", "prod_30as", "prod_30os", "prod_30ts", "prod_60ss", "prod_60as", "prod_60os", "prod_60ts", "prod_100ss", "prod_100as", "prod_100os", "prod_100ts", "prod_150ss", "prod_150as", "prod_150os", "prod_150ts", "prod_15nps", "prod_15npa"];
const PANEL_NOTES = ['Panel mounting needs a panel at least 2 millimetres thick, and is available on 1/4", 3/8" and 9/16" only.'];

/**
 * Needle valves (series ndl-ultra-100k). Codes follow the HIFLUX numbering
 * table (hiflux.net needle valve pages), limited to the codes our needle
 * valve part numbers actually use (checked against the 106 models in the
 * product API).
 */
export const NEEDLE_VALVE: SeriesDetails = {
  partNumber: {
    example: "NV20VS04-S",
    segments: [
      { label: "Product", code: "NV", options: [{ code: "NV", meaning: "Needle valve" }] },
      {
        label: "Pressure",
        code: "20",
        options: [
          { code: "10", meaning: "10,000 psi" },
          { code: "15", meaning: "15,000 psi" },
          { code: "20", meaning: "20,000 psi" },
          { code: "30", meaning: "30,000 psi" },
          { code: "60", meaning: "60,000 psi" },
          { code: "100", meaning: "100,000 psi" },
          { code: "150", meaning: "150,000 psi" },
          { code: "N", meaning: "NPT female ports, 15,000 psi" },
        ],
      },
      { label: "Stem", code: "V", options: [{ code: "V", meaning: "Vee stem" }] },
      { label: "Material", code: "S", options: [{ code: "S", meaning: "316 stainless steel" }] },
      {
        label: "Tube Size",
        code: "04",
        options: [
          { code: "02", meaning: '1/8"' },
          { code: "04", meaning: '1/4"' },
          { code: "06", meaning: '3/8"' },
          { code: "08", meaning: '1/2"' },
          { code: "09", meaning: '9/16"' },
          { code: "12", meaning: '3/4"' },
          { code: "16", meaning: '1"' },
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
          { code: "-D", meaning: "3-way, 2 stems" },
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
        description: "Inlet and outlet in line, for simple shut-off or flow control on a straight run.",
        image: `${PHOTO}/needle-valve-60k.jpg`,
        imageRating: "60000psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-straight.webp`,
      },
      {
        value: "Angle",
        code: "-A",
        description: "Flow turns 90° inside the body, saving an elbow where the line changes direction.",
        image: `${PHOTO}/needle-valve-angle-60k.jpg`,
        imageRating: "60000psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-angle.webp`,
      },
      {
        value: "3-Way 1 on Pressure",
        code: "-O",
        description: "One port is on pressure; opening the stem feeds it to both outlets at once.",
        image: `${PHOTO}/needle-valve-3way-1on-20k.jpg`,
        imageRating: "20000psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-3-way-1-on.webp`,
      },
      {
        value: "3-Way 2 on Pressure",
        code: "-T",
        description: "Two ports stay connected; the stem opens or shuts the third.",
        image: `${PHOTO}/needle-valve-3way-2on-60k.jpg`,
        imageRating: "60000psi",
        flowImage: `${FLOW}/needle-valve-flow-pattern-3-way-2-on.webp`,
      },
      {
        value: "3-Way 2 Stem",
        code: "-D",
        description: "One inlet, two outlets, each with its own stem: run one line and switch to the by-pass for maintenance.",
        image: `${PHOTO}/needle-valve-3way-2stem-15k.jpg`,
        imageRating: "15000psi",
        // Cutaway from HIFLUX's needle valve catalogue (p. 11), labels removed.
        flowImage: `${FLOW}/needle-valve-flow-pattern-3-way-2-stem.webp`,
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
      { value: "3-Way 1 on Pressure", label: "3-Way, 1 On" },
      { value: "3-Way 2 on Pressure", label: "3-Way, 2 On" },
      { value: "3-Way 2 Stem", label: "3-Way, 2 Stems" },
    ],
    filterOption: "Pressure Rating",
    // Opens on 20,000 psi Straight: its photo is stamped with its own rating (the 10,000 psi one is stamped 7,500).
    start: { "Body Type": "Straight", "Pressure Rating": "20000psi" },
    sizeOption: "Tube Size",
    legend: [
      "G: Mounting hole size using the stem gland",
      "G1: Mounting hole size using the body",
      "H: Height when the valve is fully closed",
    ],
    notes: ["All dimensions are in millimetres and for reference only; HIFLUX may change them without notice."],
    drawings: {
      nv_dm_ss: { label: "Tube Connection", src: `${DRAW}/nv_dm_ss.gif`, alt: "Straight needle valve dimension drawing" },
      nv_dm_as: { label: "Tube Connection", src: `${DRAW}/nv_dm_as.gif`, alt: "Angle needle valve dimension drawing" },
      nv_dm_os: { label: "Tube Connection", src: `${DRAW}/nv_dm_os.gif`, alt: "3-way, 1 on pressure needle valve dimension drawing" },
      nv_dm_ts: { label: "Tube Connection", src: `${DRAW}/nv_dm_ts.gif`, alt: "3-way, 2 on pressure needle valve dimension drawing" },
      nv_dm_st_option: { label: "Tube Connection", src: `${DRAW}/nv_dm_st_option.gif`, alt: "Straight needle valve dimension drawing, body and panel mounted", notes: PANEL_NOTES },
      nv_dm_as_option: { label: "Tube Connection", src: `${DRAW}/nv_dm_as_option.gif`, alt: "Angle needle valve dimension drawing, body and panel mounted", notes: PANEL_NOTES },
      nv_dm_os_option: { label: "Tube Connection", src: `${DRAW}/nv_dm_os_option.gif`, alt: "3-way, 1 on pressure needle valve dimension drawing, body and panel mounted", notes: PANEL_NOTES },
      nv_dm_ts_option: { label: "Tube Connection", src: `${DRAW}/nv_dm_ts_option.gif`, alt: "3-way, 2 on pressure needle valve dimension drawing, body and panel mounted", notes: PANEL_NOTES },
      nv_dm_st_npt: { label: "NPT Female Connection", src: `${DRAW}/nv_dm_st_npt.gif`, alt: "Straight NPT female needle valve dimension drawing" },
      nv_dm_as_npt: { label: "NPT Female Connection", src: `${DRAW}/nv_dm_as_npt.gif`, alt: "Angle NPT female needle valve dimension drawing" },
      nv21_dm_st: { label: "Tube Connection", src: `${DRAW}/nv21_dm_st.gif`, alt: "Straight 3/4 and 1 inch needle valve dimension drawing" },
      "2stem_nv_size": { src: `${DRAW}/2stem_nv_size.jpg`, alt: "3-way, 2 stem needle valve dimension drawing" },
    },
    photos: Object.fromEntries(SPEC_PHOTOS.map((k) => [k, `${SPEC_PHOTO}/${k}.jpg`])),
    ports: PORT_TYPES,
    portDrawings: "https://hiflux.net/pdf/needlevalve_en.pdf#page=13",
    // The configurator has no NPT female models yet (BACKEND-HANDOVER.md A7):
    // their rows can't pick a model there. Drop this when the API has them.
    rows: NEEDLE_VALVE_DIMENSIONS.map((r) => (r.partNumber.startsWith("NVN") ? { ...r, configurable: false } : r)),
  },
  structure: NEEDLE_VALVE_STRUCTURE,
  faq: NEEDLE_VALVE_FAQ,
};
