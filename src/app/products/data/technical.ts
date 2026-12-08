// Technical reference from the HIFLUX catalogue (hiflux_catalog_en.pdf):
// "Port Type" (catalogue pp. 59-62) and "Technical Information" (p. 63).
// Values are copied as printed; HIFLUX marks dimensions "for reference only".
// Torques are printed in kgf·cm; N·m is worked out here (1 kgf·cm = 0.0980665 N·m).

export const CATALOGUE_SOURCE = "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";

export type Port = { code: string; psi: string; tube: string; thread: string };
export type PressureClass = {
  name: string;
  rating: string;
  /** Cone angle of the connection. */
  cone: string;
  /** Parts that make the joint. */
  parts: string;
  text: string;
  ports: Port[];
};

export const PRESSURE_CLASSES: PressureClass[] = [
  {
    name: "Low Pressure",
    rating: "10,000 / 15,000 psi",
    cone: "24°",
    parts: "Gland + Sleeve",
    text: "A sleeve sits inside the gland. Used on 1/8\", 1/4\", 3/8\" and 1/2\" tube.",
    ports: [
      { code: "H1502", psi: "15,000", tube: "1/8\"", thread: "3/8\"-24 UNF" },
      { code: "H1504", psi: "15,000", tube: "1/4\"", thread: "1/2\"-20 UNF" },
      { code: "H1506", psi: "15,000", tube: "3/8\"", thread: "5/8\"-18 UNF" },
      { code: "H1008", psi: "10,000", tube: "1/2\"", thread: "13/16\"-16 UN" },
    ],
  },
  {
    name: "Medium Pressure",
    rating: "20,000 psi",
    cone: "60°",
    parts: "Gland + Collar + Nipple",
    text: "A collar and nipple are held in the gland. Nipples are made to the length you need, or cut and threaded with the HIFLUX tooling set.",
    ports: [
      { code: "H2004", psi: "20,000", tube: "1/4\"", thread: "7/16\"-20 UNF" },
      { code: "H2006", psi: "20,000", tube: "3/8\"", thread: "9/16\"-18 UNF" },
      { code: "H2009", psi: "20,000", tube: "9/16\"", thread: "13/16\"-16 UN" },
      { code: "H2012", psi: "20,000", tube: "3/4\"", thread: "3/4\"-14 NPSM" },
      { code: "H2016", psi: "20,000", tube: "1\"", thread: "1-3/8\"-12 UNF" },
    ],
  },
  {
    name: "High Pressure",
    rating: "30,000 / 60,000 psi",
    cone: "60°",
    parts: "Cone & Thread: Gland + Collar + Nipple",
    text: "The cone-and-thread standard: optimum sealing and reliable performance for liquids and gases at high pressure and temperature. 60,000 psi ports also come in metric threads.",
    ports: [
      { code: "H3002", psi: "30,000", tube: "1/8\"", thread: "1/2\"-20 UNF" },
      { code: "H3016", psi: "30,000", tube: "1\"", thread: "1-3/8\"-12 UNF" },
      { code: "H6004", psi: "60,000", tube: "1/4\"", thread: "9/16\"-18 UNF (M16x1.5)" },
      { code: "H6006", psi: "60,000", tube: "3/8\"", thread: "3/4\"-16 UNF (M20x1.5)" },
      { code: "H6009", psi: "60,000", tube: "9/16\"", thread: "1-1/8\"-12 UNF (M26x1.5)" },
    ],
  },
  {
    name: "Ultra High Pressure",
    rating: "100,000 / 150,000 psi",
    cone: "60°",
    parts: "Cone & Thread: Gland + Collar + Nipple",
    text: "The same cone-and-thread joint, sized for the highest ratings HIFLUX makes.",
    ports: [
      { code: "H10004", psi: "100,000", tube: "1/4\"", thread: "9/16\"-18 UNF" },
      { code: "H10006", psi: "100,000", tube: "3/8\"", thread: "5/8\"-18 UNF" },
      { code: "H10009", psi: "100,000", tube: "9/16\"", thread: "1-1/8\"-12 UNF" },
      { code: "H15006", psi: "150,000", tube: "3/8\"", thread: "3/4\"-16 UNF" },
    ],
  },
];

export type TorqueRow = { series: string; tube: string; hex: number; kgfcm: number | null };

/** Tube tightening torque (tubing gland), catalogue p. 63. */
export const TUBE_TORQUE: TorqueRow[] = [
  { series: "15,000 psi", tube: "1/4\"", hex: 16, kgfcm: 200 },
  { series: "15,000 psi", tube: "3/8\"", hex: 17, kgfcm: 450 },
  { series: "10,000 psi", tube: "1/2\"", hex: 22, kgfcm: 500 },
  { series: "20,000 psi", tube: "1/4\"", hex: 12, kgfcm: 280 },
  { series: "20,000 psi", tube: "3/8\"", hex: 16, kgfcm: 420 },
  { series: "20,000 psi", tube: "9/16\"", hex: 22, kgfcm: 750 },
  { series: "20,000 psi", tube: "3/4\"", hex: 30, kgfcm: 1250 },
  { series: "20,000 psi", tube: "1\"", hex: 36, kgfcm: 1800 },
  { series: "30,000 psi", tube: "1/8\"", hex: 13, kgfcm: 1040 },
  { series: "60,000 psi", tube: "1/4\"", hex: 16, kgfcm: 350 },
  { series: "60,000 psi", tube: "3/8\"", hex: 20, kgfcm: 700 },
  { series: "60,000 psi", tube: "9/16\"", hex: 30, kgfcm: 1500 },
  { series: "100,000 psi", tube: "1/4\"", hex: 16, kgfcm: 690 },
  { series: "150,000 psi", tube: "3/8\"", hex: 20, kgfcm: 1450 },
];

/** Needle valve assembly: minimum torque on the stem gland, catalogue p. 63. */
export const NEEDLE_TORQUE: TorqueRow[] = [
  { series: "10,000 / 15,000 psi", tube: "1/8\"", hex: 13, kgfcm: 170 },
  { series: "10,000 / 15,000 psi", tube: "1/4\"", hex: 17, kgfcm: 550 },
  { series: "10,000 / 15,000 psi", tube: "3/8\"", hex: 17, kgfcm: 550 },
  { series: "10,000 / 15,000 psi", tube: "1/2\"", hex: 24, kgfcm: 800 },
  { series: "20,000 psi", tube: "1/4\"", hex: 17, kgfcm: 550 },
  { series: "20,000 psi", tube: "3/8\"", hex: 17, kgfcm: 550 },
  { series: "20,000 psi", tube: "9/16\"", hex: 22, kgfcm: 1100 },
  { series: "20,000 psi", tube: "3/4\"", hex: 30, kgfcm: 3500 },
  { series: "20,000 psi", tube: "1\"", hex: 41, kgfcm: 5000 },
  { series: "30,000 psi", tube: "1/8\"", hex: 13, kgfcm: 500 },
  { series: "30,000 psi", tube: "1/4\" – 9/16\"", hex: 20, kgfcm: 550 },
  { series: "60,000 psi", tube: "1/4\" – 9/16\"", hex: 20, kgfcm: 670 },
];

/** Minimum bend radius per tube (catalogue, tube pages). Bending tighter
 *  work-hardens the tube where the stress is highest. */
export type BendRow = { tube: string; odId: string; psi: string; radius: string; mm: number };
export const BEND_RADIUS: BendRow[] = [
  { tube: '1/4"', odId: "6.35 × 2.77 mm", psi: "20,000", radius: '1.25"', mm: 31.8 },
  { tube: '3/8"', odId: "9.53 × 5.16 mm", psi: "20,000", radius: '1.75"', mm: 44.5 },
  { tube: '9/16"', odId: "14.29 × 7.92 mm", psi: "20,000", radius: '2.63"', mm: 66.8 },
  { tube: '3/4"', odId: "19.05 × 11.13 mm", psi: "20,000", radius: '3.50"', mm: 88.9 },
  { tube: '1"', odId: "25.4 × 14.27 mm", psi: "20,000", radius: '4.63"', mm: 117.6 },
  { tube: '1"', odId: "25.4 × 11.13 mm", psi: "30,000", radius: '4.63"', mm: 117.6 },
  { tube: '1/4"', odId: "6.35 × 2.11 mm", psi: "60,000", radius: '1.25"', mm: 31.8 },
  { tube: '3/8"', odId: "9.53 × 3.18 mm", psi: "60,000", radius: '1.75"', mm: 44.5 },
  { tube: '9/16"', odId: "14.29 × 4.78 mm", psi: "60,000", radius: '2.63"', mm: 66.8 },
];

export const nm = (kgfcm: number) => Math.round(kgfcm * 0.0980665 * 10) / 10;

/** Which categories show the connection classes and torque tables. */
const TECHNICAL_CATEGORIES = new Set(["high-pressure-valves", "high-pressure-fittings", "high-pressure-tubing", "union-adapters"]);
export const technicalFor = (category: string) =>
  TECHNICAL_CATEGORIES.has(category)
    ? {
        // Unions and adapters stop at 60,000 psi: no ultra high pressure class.
        classes: category === "union-adapters" ? PRESSURE_CLASSES.filter((c) => !/^Ultra/.test(c.name)) : PRESSURE_CLASSES,
        torque: [
          { title: "Tube Tightening Torque", hexLabel: "Gland Hex", rows: TUBE_TORQUE },
          { title: "Needle Valve Assembly: Minimum Torque", hexLabel: "Stem Gland Hex", rows: NEEDLE_TORQUE },
        ],
        bend: category === "high-pressure-tubing" ? BEND_RADIUS : undefined,
      }
    : undefined;
