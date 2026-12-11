import type { DimensionRow } from "../types";

const CAD = "https://pblol2.blob.core.windows.net/hiflux/air-operated-valve/cad";

/**
 * Air operated valve (normally closed) dimensions (mm), one row per model we
 * sell (the 40 in the product API). Values are HIFLUX's spec tables (catalogue
 * aov_en.pdf p. 31, the same as hiflux.net aov_nc11/20/60sub.html, Dec 2026),
 * "for reference only". Angle and 3-way 1 on bodies have no C.
 * `cad`: HIFLUX publishes CAD files for only some models (hiflux.net/pdf/cad,
 * checked file by file); the rest are on request.
 */

// HIFLUX's CAD files that exist, by part number: p = 2D PDF, s = 3D STEP (zipped).
const CAD_FILES: Record<string, "p" | "s" | "ps"> = {
  "AOV15CS02-S": "s", "AOV15CS04-S": "ps", "AOV15CS06-S": "p", "AOV10CS08-S": "p",
  "AOV20CS04-S": "ps", "AOV20CS06-S": "p", "AOV20CS09-S": "ps",
  "AOV60CS04-S": "ps", "AOV60CS06-S": "p", "AOV60CS09-S": "ps",
  "AOV15CS02-A": "s", "AOV20CS04-A": "s", "AOV20CS09-A": "s",
  "AOV60CS04-A": "p", "AOV60CS06-A": "p", "AOV60CS09-A": "ps",
  "AOV15CS04-T": "ps",
};

const BODIES = {
  S: { value: "Straight", key: "ss", drawing: "straight", letters: ["A", "B", "C", "D", "E", "ØF", "G", "H"] },
  A: { value: "Angle", key: "as", drawing: "angle", letters: ["A", "B", "D", "E", "ØF", "G", "H"] },
  O: { value: "3Way/1on", key: "os", drawing: "3way_1on", letters: ["A", "B", "D", "E", "ØF", "G", "H"] },
  T: { value: "3Way/2on", key: "ts", drawing: "3way_2on", letters: ["A", "B", "C", "D", "E", "ØF", "G", "H"] },
} as const;

const TUBE: Record<string, string> = { "02": '1/8"', "04": '1/4"', "06": '3/8"', "08": '1/2"', "09": '9/16"' };

// Port, Cv and orifice are the same for every body type of a model.
const MODEL: Record<string, { port: string; cv: string; orifice: string }> = {
  "15CS02": { port: "H1502", cv: "0.12", orifice: "1.4" },
  "15CS04": { port: "H1504", cv: "0.2", orifice: "3.2" },
  "15CS06": { port: "H1506", cv: "0.2", orifice: "3.2" },
  "10CS08": { port: "H1008", cv: "1.62", orifice: "8.5" },
  "20CS04": { port: "H2004", cv: "0.31", orifice: "3.2" },
  "20CS06": { port: "H2006", cv: "0.75", orifice: "5.5" },
  "20CS09": { port: "H2009", cv: "1.3", orifice: "7.9" },
  "60CS04": { port: "H6004", cv: "0.08", orifice: "2" },
  "60CS06": { port: "H6006", cv: "0.09", orifice: "2" },
  "60CS09": { port: "H6009", cv: "0.14", orifice: "2" },
};

// HIFLUX's tables: the body's letters in drawing order (see BODIES), then block thickness.
const TABLES: Record<keyof typeof BODIES, Record<string, string>> = {
  S: {
    "15CS02": "38 19 30 23 45 99 79.5 261.8 20",
    "15CS04": "50 25 40 30 50 141 66 239 20",
    "15CS06": "50 25 40.3 29.5 50 141 66 239 20",
    "10CS08": "63 31.5 60.5 44.5 75 145 81.5 321.3 25",
    "20CS04": "50 25 40 30 50 141 66 239 20",
    "20CS06": "50 25 40 30 50 141 66 239 20",
    "20CS09": "63 31.5 60 44 73 145 81.5 319.3 25",
    "60CS04": "50 25 43 33 54 141 66 243 25",
    "60CS06": "50 25 43 33 57 141 66 246 25",
    "60CS09": "67 33.5 43 33 62 141 66 251 38",
  },
  A: {
    "15CS02": "38 19 23 45 99 79.5 261.8 20",
    "15CS04": "50 25 30 62 141 66 251 20",
    "15CS06": "50 25 30 62 141 66 251 20",
    "10CS08": "63 31.5 44.5 86 145 81.5 332.3 25",
    "20CS04": "50 25 30 62 141 66 251 20",
    "20CS06": "50 25 30 62 141 66 251 20",
    "20CS09": "63 31.5 44 85.5 145 81.5 331.8 25",
    "60CS04": "50 25 33 60.5 141 66 249.5 25",
    "60CS06": "50 25 33 66.5 141 66 255.5 25",
    "60CS09": "67 31.5 33 67 141 66 256 38",
  },
  O: {
    "15CS02": "38 19 23 45 99 79.5 261.8 20",
    "15CS04": "50 25 30 62 141 66 251 20",
    "15CS06": "50 25 30 62 141 66 251 20",
    "10CS08": "63 31.5 44.5 86 145 81.5 332.3 25",
    "20CS04": "50 25 30 62 141 66 251 20",
    "20CS06": "50 25 30 62 141 66 251 20",
    "20CS09": "63 31.5 44 86 145 81.5 332.3 25",
    "60CS04": "50 25 33 60.5 141 66 249.5 25",
    "60CS06": "50 25 33 67 141 66 256 25",
    "60CS09": "67 33.5 33 71.5 141 66 260.5 38",
  },
  T: {
    "15CS02": "38 19 30 23 45 99 79.5 261.8 20",
    "15CS04": "50 25 40 30 66.5 141 66 255.5 20",
    "15CS06": "50 25 41 30 66.5 141 66 255.5 20",
    "10CS08": "63 31.5 60.5 44.5 92 145 81.5 338.3 25",
    "20CS04": "50 25 40 30 66.5 141 66 255.5 20",
    "20CS06": "50 25 40 30 66.5 141 66 255.5 20",
    "20CS09": "63 31.5 60 44 92 145 81.5 338.3 25",
    "60CS04": "50 25 43 33 60.5 141 66 249.5 25",
    "60CS06": "50 25 43 33 71.5 141 66 260.5 25",
    "60CS09": "67 33.5 43 33 77 141 66 266 38",
  },
};

function row(body: keyof typeof BODIES, model: string): DimensionRow {
  const b = BODIES[body];
  const partNumber = `AOV${model}-${body}`;
  const values = TABLES[body][model].split(" ");
  const psi = model.slice(0, 2);
  const files = CAD_FILES[partNumber];
  return {
    partNumber,
    match: { "Pressure Rating": `${psi},000 psi`, "Body Type": b.value, "Tube Size": TUBE[model.slice(-2)] },
    // HIFLUX has one photo per pressure page: the 15,000 psi page's covers the 10,000 psi 1/2".
    photo: `nc${psi === "10" ? "15" : psi}${b.key}`,
    drawing: b.drawing,
    size: { ...MODEL[model], block: values[b.letters.length], dims: Object.fromEntries(b.letters.map((l, i) => [l, values[i]])) },
    ...(files && { cad: { ...(files.includes("p") && { pdf: `${CAD}/${partNumber}.pdf` }), ...(files.includes("s") && { step: `${CAD}/${partNumber}.zip` }) } }),
  };
}

export const AIR_OPERATED_VALVE_DIMENSIONS: DimensionRow[] = (Object.keys(BODIES) as (keyof typeof BODIES)[]).flatMap((body) =>
  Object.keys(MODEL).map((model) => row(body, model)),
);
