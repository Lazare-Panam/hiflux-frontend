// Frontend-only editorial overlay for product category pages.
//
// The catalog API (getCatalog) returns banner + product grid for these
// categories but leaves intro/keyFeatures/cta/seo null. This file supplies the
// long-form editorial content — an intro above the product grid and reference
// sections below it — keyed by catalog id, WITHOUT any backend change. Only
// categories present in CATEGORY_EDITORIAL get the overlay; all others render
// exactly as before.
//
// Copy is stored as backtick strings so inch marks (") and unicode (−, ×, °)
// never need escaping and never reach JSX as raw text.

const CONTACT = "/contact";
const CATALOG_PDF =
  "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";

export type CTA = { label: string; href: string; external?: boolean };

export type EditorialBlock =
  | { type: "prose"; heading?: string; paragraphs: string[] }
  | { type: "bullets"; heading?: string; paragraphs?: string[]; items: string[] }
  | {
      type: "table";
      heading?: string;
      paragraphs?: string[];
      columns: string[];
      rows: string[][];
      footnote?: string;
    }
  | { type: "links"; links: CTA[] }
  | { type: "cta"; heading: string; body: string; buttons: CTA[] };

export type CategoryEditorial = {
  seo?: { title: string; description: string };
  // Frontend-only override for the visible hero <h1> (otherwise the CMS
  // bannerTitle is used). Set when the SEO heading differs from the CMS banner.
  bannerTitle?: string;
  canonical?: string;
  above?: { paragraphs: string[]; ctas: CTA[] };
  below?: EditorialBlock[];
};

const REQUEST_QUOTE: CTA = { label: "Request a Quote", href: CONTACT };
const SPEAK_ENGINEER: CTA = { label: "Speak to an Engineer", href: CONTACT };
const DOWNLOAD_CATALOGUE: CTA = {
  label: "Download the Catalogue",
  href: CATALOG_PDF,
  external: true,
};

export const CATEGORY_EDITORIAL: Record<string, CategoryEditorial> = {
  "high-pressure-valves": {
    seo: {
      title: "High Pressure Valves – Needle, Check & Relief | Hiflux UK",
      description:
        "High pressure needle, check, ball, relief, control and air operated (AOV) valves rated up to 100,000 psi. UK supply and engineering support from Hiflux.",
    },
    bannerTitle: "High pressure valves for extreme service | Hiflux UK",
    canonical: "https://www.hiflux.uk.com/products/high-pressure-valves",
  },

  "lok-fittings-valves": {
    seo: {
      title: "LOK Tube Fittings & Valves to 6,000 psi | Hiflux UK",
      description:
        "HIFLUX LOK double-ferrule tube fittings, needle, ball and check valves and instrumentation tubing for leak-tight connections up to 6,000 psi.",
    },
    bannerTitle: "LOK tube fittings and valves for instrumentation systems",
    canonical: "https://www.hiflux.uk.com/products/lok-fittings-valves",
  },

  "pressure-temp-flow": {
    seo: {
      title: "Pressure Gauges, Thermocouples & Pumps | Hiflux UK",
      description:
        "HIFLUX stainless steel pressure gauges, K-type thermocouples rated to 60,000 psi and compact air diaphragm pumps for high pressure systems. UK supply.",
    },
    bannerTitle: "Pressure, temperature and flow for high pressure systems",
    canonical: "https://www.hiflux.uk.com/products/pressure-temp-flow",
  },

  "high-pressure-regulators": {
    seo: {
      title: "High Pressure Regulators – HPR & Back Pressure | Hiflux UK",
      description:
        "High pressure regulators from 500 to 20,000 psi: general, high pressure (HPR), back pressure and air operated back pressure regulators. UK supply.",
    },
    canonical: "https://www.hiflux.uk.com/products/high-pressure-regulators",
  },

  "union-adapters": {
    seo: {
      title: "High Pressure Unions & Adapters to 60,000 psi | Hiflux UK",
      description:
        "High pressure unions, male and female adapters, bulkhead unions and LOK adapters rated to 60,000 psi for joining tube sizes and pressure classes.",
    },
    canonical: "https://www.hiflux.uk.com/products/union-adapters",
  },

  "high-pressure-fittings": {
    seo: {
      title: "High Pressure Fittings & Manifold Components | Hiflux UK",
      description:
        "Cone and thread fittings in 316 stainless, rated 10,000 to 150,000 psi. Elbow, tee and cross bodies with glands, collars and sleeves. Request a quote.",
    },
    bannerTitle:
      "High-pressure fittings and manifold components for extreme service",
    canonical: "https://www.hiflux.uk.com/products/high-pressure-fittings",
    above: {
      paragraphs: [
        `Cone and thread fittings in cold-formed stainless steel 316, rated from 10,000 psi to 150,000 psi, in elbow, tee and cross bodies with matched glands, collars and sleeves. Operating range −423°F (−252°C) to 1200°F (649°C).`,
      ],
      ctas: [REQUEST_QUOTE, DOWNLOAD_CATALOGUE],
    },
  },

  "high-pressure-tubing": {
    seo: {
      title: "High Pressure Tubing & Nipples UK | Hiflux UK",
      description:
        "Stainless steel high-pressure tube, coned and threaded nipples and tube support for cone and thread systems to 100,000 psi. Certificates on request.",
    },
    bannerTitle:
      "Ultra-high pressure tubing for extreme applications | Hiflux UK",
    canonical: "https://www.hiflux.uk.com/products/high-pressure-tubing",
    above: {
      paragraphs: [
        `Stainless steel high-pressure tube, pre-coned and threaded nipples, and tube support for cone and thread systems rated to 100,000 psi. Supplied from the HIFLUX factory, with lead times quoted up front.`,
      ],
      ctas: [REQUEST_QUOTE, DOWNLOAD_CATALOGUE],
    },
    below: [
      {
        type: "bullets",
        heading: "Tube or nipple?",
        paragraphs: [
          `Both connect into the same fittings; the difference is who prepares the ends.`,
        ],
        items: [
          `Tube is supplied plain and coned and threaded on site using a HIFLUX tooling set. This gives you exact lengths and the ability to rework a rig, but requires the tool and someone trained to use it.`,
          `Nipples arrive already coned and threaded at both ends, ordered to the length you specify. No tooling needed, and the preparation is done to the manufacturer's standard — which removes the most common cause of joint failure.`,
        ],
      },
      {
        type: "prose",
        paragraphs: [
          `Most first-time buyers should start with nipples and add a tooling set once the system stabilises.`,
        ],
      },
      {
        type: "links",
        links: [
          {
            label: "View tooling sets",
            href: "/products/high-pressure-tubing/tool-coning",
          },
        ],
      },
      {
        type: "table",
        heading: "Minimum bend radius",
        columns: ["Tube size (OD × ID)", "Rating", "Minimum bend radius"],
        rows: [
          [`1/4" (6.35 × 2.77 mm)`, `20,000 psi`, `1.25" (31.8 mm)`],
          [`3/8" (9.53 × 5.16 mm)`, `20,000 psi`, `1.75" (44.5 mm)`],
          [`9/16" (14.29 × 7.92 mm)`, `20,000 psi`, `2.63" (66.8 mm)`],
          [`3/4" (19.05 × 11.13 mm)`, `20,000 psi`, `3.50" (88.9 mm)`],
          [`1" (25.4 × 14.27 mm)`, `20,000 psi`, `4.63" (117.6 mm)`],
          [`1" (25.4 × 11.13 mm)`, `30,000 psi`, `4.63" (117.6 mm)`],
          [`1/4" (6.35 × 2.11 mm)`, `60,000 psi`, `1.25" (31.8 mm)`],
          [`3/8" (9.53 × 3.18 mm)`, `60,000 psi`, `1.75" (44.5 mm)`],
          [`9/16" (14.29 × 4.78 mm)`, `60,000 psi`, `2.63" (66.8 mm)`],
        ],
        footnote: `Bending tighter than these figures work-hardens the tube at the point of highest stress. Where the route will not allow the radius, use a fitting rather than forcing the bend.`,
      },
      {
        type: "prose",
        heading: "Supporting the run",
        paragraphs: [
          `Small-bore tube under cycling or pulsating pressure fatigues at the thread root. Tube support products restrain the run; anti-vibration fitting sets address the joint itself. On a pump or compressor circuit, specify both.`,
        ],
      },
      {
        type: "cta",
        heading: "Send us your specification",
        body: `Working pressure, tube size, length and whether you want plain tube or prepared nipples.`,
        buttons: [REQUEST_QUOTE, SPEAK_ENGINEER],
      },
    ],
  },
};

export function getCategoryEditorial(id: string): CategoryEditorial | undefined {
  return CATEGORY_EDITORIAL[id];
}
