import type { CodeOption, FaqEntry, PartNumberSegment } from "../types";

// Shared by HIFLUX's three relief valves: factory set (series
// saf-rel-factory-60k), field adjustable and proportional (both inside the
// special valves series, spc-ctrl-75k: docs/BACKEND-HANDOVER.md A27).
// Sources, Dec 2026: HIFLUX's relief valve catalogue reliefvalve_en.pdf
// (pp. 4, 22–28, dated 26 Dec 2025), hiflux.net (E_product1 wr_id 17, 33–36
// and their rvsub / rv10asub / rv20asub / rv15psub / rv20psub spec pages) and
// hifluxshop.com. Where they differ, the catalogue is used (see the handover).

export const BLOB = "https://pblol2.blob.core.windows.net/hiflux";
export const IMG = `${BLOB}/relief-valve`;
export const DRAW = `${IMG}/drawings`;
export const STRUCT = `${IMG}/structure`;
export const CAD = `${IMG}/cad`;
export const CATALOGUE = "https://hiflux.net/pdf/reliefvalve_en.pdf";

/** HIFLUX publishes a 2D PDF and a 3D STEP (zipped) for all 11 relief valves (hiflux.net/pdf/cad). */
export const cadFor = (partNumber: string) => ({ pdf: `${CAD}/${partNumber}.pdf`, step: `${CAD}/${partNumber}.zip` });

/** The product code and HIFLUX's material codes (catalogue p. 4); only S is in our range. */
export const PRODUCT: PartNumberSegment = { label: "Product", code: "RV", options: [{ code: "RV", meaning: "Relief valve" }] };

const MATERIALS: CodeOption[] = [
  { code: "S", meaning: "316 stainless steel" },
  { code: "H", meaning: "Hastelloy (on request)" },
  { code: "HC", meaning: "Hastelloy C276 wetted parts (on request)" },
  { code: "IN", meaning: "Inconel 600 (on request)" },
  { code: "IN625", meaning: "Inconel 625 (on request)" },
  { code: "IN825", meaning: "Inconel 825 (on request)" },
  { code: "TI", meaning: "Titanium (on request)" },
  { code: "NI", meaning: "Nickel 200 (on request)" },
];
export const MATERIAL: PartNumberSegment = { label: "Material", code: "S", options: MATERIALS };

/** HIFLUX's "Where" list (the same on the catalogue and hiflux.net). */
const WHERE =
  "Where the system needs protecting from overpressure after a fault, where pressure builds up from thermal expansion, where a small discharge is not a problem at high pressure, and where the valve must shut off fully without leaking.";

/** HIFLUX's "Where not" list; the proportional valve's leaves out the discharge line (it opens further as pressure rises). */
export function whereFaq(proportional = false): FaqEntry[] {
  const discharge = proportional ? "" : " systems where the discharge must grow as the pressure rises,";
  return [
    { q: "Where should I use it?", a: `HIFLUX recommends it ${WHERE.charAt(0).toLowerCase()}${WHERE.slice(1)}`, icon: "help" },
    {
      q: "Where shouldn't I use it?",
      a: `Below about 1,000 psi,${discharge} where back pressure builds up at the outlet (drain) port, and with corrosive liquids or gases that can damage the valve, or cryogenic fluids such as liquid nitrogen.${proportional ? " Also avoid high temperature fluids that can damage it." : ""} Tell us about your system and we will check it.`,
      icon: "help",
    },
  ];
}

/** ATEX receipts on our certifications page (data.ts): number per valve. */
export function atexFaq(number: string): FaqEntry {
  return {
    q: "Is it ATEX certified?",
    a: `HIFLUX holds an ATEX technical file receipt for it from ICIM S.p.A. (notified body 0425), number ${number}, Ex II 2D/2G IIC c TX, valid to 30 Aug 2031. It confirms the notified body holds the technical file; it is not a type-examination certificate. A copy is available on request.`,
    icon: "certificate",
  };
}

export const CERTIFICATES_FAQ: FaqEntry = {
  q: "Do you supply certificates?",
  a: "Yes, on request. Ask when you order or request a quote, and we will send the certificates for your valves.",
  icon: "certificate",
};

export const CAD_FAQ: FaqEntry = {
  q: "Can I download CAD files?",
  a: "Yes. Every model has HIFLUX's 2D drawing (PDF) and 3D model (STEP) in the CAD column of the Dimensions table.",
  icon: "help",
};

export const MATERIALS_FAQ: FaqEntry = {
  q: "Can it be made in other materials?",
  a: "The standard valve is stainless steel. HIFLUX can make its valves in Hastelloy, Inconel, titanium or nickel for other liquids and gases, on request. Ask us with your fluid and pressure.",
  icon: "material",
};
