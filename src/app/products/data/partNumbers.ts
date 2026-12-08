// Not shown on any page right now; kept for later (see docs/REMOVED-COMPONENTS.md).
// How a HIFLUX part number is built, from the "Catalog Numbering System" page
// of the HIFLUX catalogue (hiflux.net/pdf/needlevalve_en.pdf, p. 3). Only the
// codes that apply to each category are listed.

export type PartSegment = {
  /** The characters in the example, e.g. "NV". */
  code: string;
  /** What this position is, e.g. "Product". */
  label: string;
  /** What the example's code means here. */
  meaning: string;
  /** Other codes in this position. */
  others: string[];
};

export type PartNumberGuide = {
  example: string;
  /** The example in words. */
  reads: string;
  segments: PartSegment[];
};

export const PART_NUMBERS: Record<string, PartNumberGuide> = {
  "high-pressure-valves": {
    example: "NV20VS04-S",
    reads: "Needle Valve, 20,000 Psi, Vee Stem, 316 Stainless Steel, 1/4\", Straight Body",
    segments: [
      {
        code: "NV",
        label: "Product",
        meaning: "Needle Valve",
        others: ["CV Check Valve", "BV Ball Valve", "AOV Air Operated Valve", "RV Relief Valve", "SH Safety Head", "CON Control Valve", "HRS-NV Hydrogen Station Needle Valve"],
      },
      {
        code: "20",
        label: "Pressure",
        meaning: "20,000 Psi",
        others: ["03 3,000 Psi", "15 15,000 Psi", "30 30,000 Psi", "60 60,000 Psi", "100 100,000 Psi", "150 150,000 Psi"],
      },
      {
        code: "V",
        label: "Type",
        meaning: "Vee Stem (Shut-Off)",
        others: ["R Regulating Stem", "Check: O O-Ring, B Ball", "AOV: O Normally Open, C Normally Closed", "Relief: FS Factory Set, FA Field Adjustable, PP Proportional"],
      },
      {
        code: "S",
        label: "Material",
        meaning: "316 Stainless Steel",
        others: ["H Hastelloy", "HC Hastelloy C276 Wetted Parts", "IN Inconel 600", "IN625 Inconel 625", "IN825 Inconel 825", "NI Nickel 200", "TI Titanium"],
      },
      {
        code: "04",
        label: "Tube Size",
        meaning: "1/4\"",
        others: ["02 1/8\"", "06 3/8\"", "08 1/2\"", "09 9/16\"", "12 3/4\"", "16 1\""],
      },
      {
        code: "-S",
        label: "Body",
        meaning: "Straight",
        others: ["-A Angle", "-O 3-Way / 1-On", "-T 3-Way / 2-On", "-D 3-Way 2-Stem"],
      },
    ],
  },
};

export const partNumbersFor = (category: string): PartNumberGuide | undefined => PART_NUMBERS[category];
