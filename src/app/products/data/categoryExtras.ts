// Frontend-only additions to category pages, kept here until they move to the
// backend (see the "frontend first" plan). Two kinds:
//
// 1. EXTRA_CARDS: products that live inside another series but belong on this
//    category page as their own card. Example: Safety Heads and Rupture Discs are
//    in the Fitting Accessory series, but customers look for them under Safety
//    Valves (as HIFLUX's shop does: Safety Valve = Relief Valve + Safety Head &
//    Rupture Disc). The card summarises only the matching models and opens the
//    source series with that type already chosen.
//
// 2. SUBGROUPS: splits one type into named groups on the page, e.g. the Safety
//    Valve type into "Relief Valve" and "Safety Head & Rupture Disc".
//
// 3. HIDE_SERIES_APPLICATIONS: categories whose series pages leave out the
//    "Where this series is used" band.

const IMG = "https://pblol2.blob.core.windows.net/hiflux";

export type ExtraCard = {
  /** Unique key on the page. */
  key: string;
  name: string;
  /** The type it is filed under on the page (matches the series' tag). */
  tag: string;
  thumbnailImage: string;
  /** The series that holds these models, and its category path. */
  seriesId: string;
  seriesCategory: string;
  /** Which models of that series: the spec key and the values to keep. */
  specKey: string;
  values: string[];
  /** The configurator option and value picked when the card is opened. */
  option: string;
  optionValue: string;
};

export const EXTRA_CARDS: Record<string, ExtraCard[]> = {
  "high-pressure-valves": [
    {
      key: "relief-field-adjustable",
      name: "High Pressure Relief Valve - Field Adjustable",
      tag: "Safety Valve",
      thumbnailImage: `${IMG}/Products/01-hiflux-products/relief-valve-adjustable.webp`,
      seriesId: "spc-ctrl-75k",
      seriesCategory: "high-pressure-valves",
      specKey: "Valve Type",
      values: ["Relief Valve - Field Adjustable"],
      option: "Valve Type",
      optionValue: "Relief Valve - Field Adjustable",
    },
    {
      key: "relief-proportional",
      name: "High Pressure Relief Valve - Proportional",
      tag: "Safety Valve",
      thumbnailImage: `${IMG}/hiflux-net/products/high-pressure-valves/171-pro_proportional_img.jpg`,
      seriesId: "spc-ctrl-75k",
      seriesCategory: "high-pressure-valves",
      specKey: "Valve Type",
      values: ["Relief Valve - Proportional"],
      option: "Valve Type",
      optionValue: "Relief Valve - Proportional",
    },
    {
      key: "safety-head-rupture-disc",
      name: "High Pressure Safety Head & Rupture Disc",
      tag: "Safety Valve",
      thumbnailImage: `${IMG}/Products/01-hiflux-products/safety-head-rupture-disc.webp`,
      seriesId: "acc-ultra-150k",
      seriesCategory: "high-pressure-fittings",
      specKey: "Type",
      values: ["Safety Head", "Rupture Disc"],
      option: "Type",
      optionValue: "Safety Head",
    },
  ],
};

/** Card key (series id or extra card key) -> group within its type. */
export const SUBGROUPS: Record<string, Record<string, string>> = {
  "high-pressure-valves": {
    "saf-rel-factory-60k": "Relief Valve",
    "relief-field-adjustable": "Relief Valve",
    "relief-proportional": "Relief Valve",
    "safety-head-rupture-disc": "Safety Head & Rupture Disc",
  },
};

// The API's "applications" text for these series is a generic blurb copied
// from other products (e.g. "5,500–150,000psi" on a 3,000 psi regulator), so
// the band is left out until the backend text is corrected. The category
// page has its own, correct "Where HIFLUX ... Are Used" section.
// Pressure, temperature & flow: hidden at the user's request (8 Dec 2026).
export const HIDE_SERIES_APPLICATIONS = new Set(["high-pressure-regulators", "pressure-temp-flow"]);
