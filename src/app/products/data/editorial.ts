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
  // A guide or article worth reading before choosing, shown as a callout
  // under the intro on the category page (internal link for SEO).
  guide?: { eyebrow: string; title: string; text: string; cta: CTA };
  below?: EditorialBlock[];
};

const REQUEST_QUOTE: CTA = { label: "Request a Quote", href: CONTACT };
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
    above: {
      paragraphs: [
        `LOK is the instrumentation range: tube, two-ferrule tube fittings and valves for lines up to 6,000 psi. Each fitting grips the tube with a front and back ferrule, so there is no threading, flaring or welding. For higher pressures use HIFLUX cone and thread fittings; the LOK to female adapter joins the two.`,
      ],
      ctas: [],
    },
  },

  "pressure-temp-flow": {
    seo: {
      title: "Pressure Gauges, Thermocouples & Pumps | Hiflux UK",
      description:
        "HIFLUX stainless steel pressure gauges, K-type thermocouples rated to 60,000 psi and compact air diaphragm pumps for high pressure systems. UK supply.",
    },
    bannerTitle: "Pressure, temperature and flow for high pressure systems",
    canonical: "https://www.hiflux.uk.com/products/pressure-temp-flow",
    above: {
      paragraphs: [
        `Instruments to go with HIFLUX valves and fittings. Pressure gauges read line pressure on a stainless steel case and movement, with a dual kg/cm² and psi dial. Thermocouples measure fluid temperature directly in a 60,000 psi port, with no separate fitting. The small air diaphragm pump moves water, oil and chemicals using compressed air.`,
      ],
      ctas: [],
    },
  },

  "high-pressure-regulators": {
    seo: {
      title: "High Pressure Regulators – HPR & Back Pressure | Hiflux UK",
      description:
        "High pressure regulators from 500 to 20,000 psi: general, high pressure (HPR), back pressure and air operated back pressure regulators. UK supply.",
    },
    bannerTitle: "High pressure regulators and back pressure regulators",
    canonical: "https://www.hiflux.uk.com/products/high-pressure-regulators",
    above: {
      paragraphs: [
        `A pressure-reducing regulator (GPR or HPR) keeps the pressure after it steady, whatever the supply does. A back pressure regulator (BPR or ABPR) works the other way round: it keeps the pressure before it at the set value and opens only to let off what rises above it.`,
      ],
      ctas: [],
    },
  },

  "union-adapters": {
    seo: {
      title: "High Pressure Unions & Adapters to 60,000 psi | Hiflux UK",
      description:
        "High pressure unions, male and female adapters, bulkhead unions and LOK adapters rated to 60,000 psi for joining tube sizes and pressure classes.",
    },
    bannerTitle: "High pressure unions and adapters for joining pressure classes",
    canonical: "https://www.hiflux.uk.com/products/union-adapters",
    above: {
      paragraphs: [
        `Unions join two tubes of the same or different sizes. Adapters connect one pressure class or thread to another: 15,000, 20,000, 30,000 and 60,000 psi cone and thread, NPT pipe thread and LOK tube fittings.`,
      ],
      ctas: [REQUEST_QUOTE, DOWNLOAD_CATALOGUE],
    },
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
    guide: {
      eyebrow: "Selection Guide",
      title: "New To High Pressure Cone And Thread Fittings?",
      text: "How the metal-to-metal seal works, how to choose glands, collars and sleeves from 10,000 to 150,000 psi, and the assembly mistakes to avoid.",
      cta: { label: "Read The Cone And Thread Fittings Guide", href: "/news/high-pressure-cone-and-thread-fittings-guide" },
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
  },
};

export function getCategoryEditorial(id: string): CategoryEditorial | undefined {
  return CATEGORY_EDITORIAL[id];
}
