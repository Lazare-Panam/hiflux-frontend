// Catalogues and data sheets per category. The product API has no catalogue
// links yet (only the needle series has a datasheetUrl), so they live here
// until the backend carries them. All files are HIFLUX's own PDFs; sizes were
// checked against the files (Dec 2026).
const NET = "https://hiflux.net/pdf";

export type Download = {
  title: string;
  /** One line under the title. */
  note?: string;
  href: string;
  /** Shown as "PDF · 2.0 MB". */
  size: string;
};

export type CategoryDownloads = {
  /** The big card: usually the full e-catalogue. */
  featured?: Download;
  items: Download[];
};

export const FULL_CATALOGUE: Download = {
  title: "HIFLUX Full E-Catalogue",
  note: "Every Valve, Fitting, Tube And Regulator In One Book",
  href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf",
  size: "20.8 MB",
};

// Data sheet per valve type. Not shown on the valves page (only the full and
// hydrogen catalogues are); kept for the series pages.
export const TYPE_CATALOGUES: Record<string, Download> = {
  "Needle Valve": { title: "Needle Valves", note: "Ratings, Sizes & Dimensions", href: `${NET}/needlevalve_en.pdf`, size: "2.0 MB" },
  "Check Valve": { title: "Check Valves", note: "Cracking Pressures & Options", href: `${NET}/checkvalve_en.pdf`, size: "1.6 MB" },
  "Ball Valve": { title: "Ball Valves", note: "2-Way & 3-Way Layouts", href: `${NET}/ballvalve_en.pdf`, size: "1.6 MB" },
  "Air Operated Valve": { title: "Air Operated Valves", note: "Normally Open & Closed", href: `${NET}/aov_en.pdf`, size: "1.7 MB" },
  "Relief Valve": { title: "Relief Valves", note: "Set Ranges & Springs", href: `${NET}/reliefvalve_en.pdf`, size: "1.9 MB" },
  "Safety Head & Rupture Disc": { title: "Safety Heads & Rupture Discs", note: "Burst Ratings & Holders", href: `${NET}/safetyvalve_en.pdf`, size: "1.6 MB" },
  "Special Valve": { title: "Special Valves", note: "Control & Custom Designs", href: `${NET}/specialvalve_en.pdf`, size: "1.9 MB" },
};

export const DOWNLOADS: Record<string, CategoryDownloads> = {
  "high-pressure-valves": {
    featured: FULL_CATALOGUE,
    items: [
      {
        title: "Hydrogen Valves & Fittings",
        note: "KS-Certified Valves For H2 Refuelling Stations",
        href: `${NET}/hiflux_hydrogenvalve_en.pdf`,
        size: "0.8 MB",
      },
    ],
  },
  "high-pressure-fittings": {
    featured: FULL_CATALOGUE,
    items: [
      {
        title: "Hydrogen Valves & Fittings",
        note: "Fittings And Valves For H2 Refuelling Stations",
        href: `${NET}/hiflux_hydrogenvalve_en.pdf`,
        size: "0.8 MB",
      },
    ],
  },
  "union-adapters": {
    featured: FULL_CATALOGUE,
    items: [
      {
        title: "Hydrogen Valves & Fittings",
        note: "Valves, Fittings And Adapters For H2 Refuelling Stations",
        href: `${NET}/hiflux_hydrogenvalve_en.pdf`,
        size: "0.8 MB",
      },
    ],
  },
  "high-pressure-tubing": {
    featured: FULL_CATALOGUE,
    items: [
      {
        title: "Hydrogen Valves & Fittings",
        note: "Valves, Fittings And Tube For H2 Refuelling Stations",
        href: `${NET}/hiflux_hydrogenvalve_en.pdf`,
        size: "0.8 MB",
      },
    ],
  },
  "high-pressure-regulators": {
    featured: FULL_CATALOGUE,
    items: [
      {
        title: "Regulators",
        note: "GPR, HPR & BPR Ratings And Dimensions",
        href: `${NET}/regulator_en.pdf`,
        size: "1.6 MB",
      },
    ],
  },
  "lok-fittings-valves": {
    featured: FULL_CATALOGUE,
    items: [
      {
        title: "LOK Fittings & Valves",
        note: "LOK Valves, Tube Fittings, AN, Pipe & VCR Fittings",
        href: `${NET}/lokfitting_en.pdf`,
        size: "2.2 MB",
      },
    ],
  },
  "pressure-temp-flow": {
    featured: FULL_CATALOGUE,
    items: [
      {
        title: "Pressure Gauges & Thermocouples",
        note: "Gauge Ranges, Sizes And Thermocouple Specifications",
        href: `${NET}/gauge_en.pdf`,
        size: "1.3 MB",
      },
    ],
  },
};

export const downloadsFor = (category: string): CategoryDownloads | undefined => DOWNLOADS[category];
