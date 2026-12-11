import type { CodeOption, FaqEntry, PartNumberSegment } from "../types";

// Shared by HIFLUX's special valves we sell: wellhead gauge, bleed, double
// block and bleed, high temperature and control valves, all "Valve Type"
// values of the special valves series (spc-ctrl-75k: docs/BACKEND-HANDOVER.md A37).
// Sources, Dec 2026: HIFLUX's catalogue specialvalve_en.pdf (pp. 4, 32–36,
// PDF pages 5–10, dated 26 Dec 2025) and hiflux.net (E_product1 wr_id 52–57
// and their wv20sub / vv20sub / dbnv20sub / hv20sub / conv03sub / conv07sub
// spec pages).

export const BLOB = "https://pblol2.blob.core.windows.net/hiflux";
export const IMG = `${BLOB}/special-valve`;
export const DRAW = `${IMG}/drawings`;
export const STRUCT = `${IMG}/structure`;
export const CAD = `${IMG}/cad`;
export const PHOTO = `${BLOB}/Products/01-hiflux-products`;
export const CATALOGUE = "https://hiflux.net/pdf/specialvalve_en.pdf";
/** The catalogue's Port Type pages (pp. 58–61). */
export const PORT_PAGES = `${CATALOGUE}#page=11`;

/** 316 stainless steel; HIFLUX's other material codes (catalogue p. 4) are on request (MATERIALS_FAQ). */
const MATERIALS: CodeOption[] = [{ code: "S", meaning: "316 stainless steel" }];
export const MATERIAL: PartNumberSegment = { label: "Material", code: "S", options: MATERIALS };

export const VEE_STEM: PartNumberSegment = { label: "Stem", code: "V", options: [{ code: "V", meaning: "Vee stem" }] };

/** Tube size codes, with the ones a valve isn't made in left out by the caller. */
export function tubeSizes(code: string, sizes: CodeOption[]): PartNumberSegment {
  return { label: "Tube Size", code, options: sizes };
}
export const TUBE: Record<string, CodeOption> = {
  "04": { code: "04", meaning: '1/4"' },
  "06": { code: "06", meaning: '3/8"' },
  "09": { code: "09", meaning: '9/16"' },
};

export const CERTIFICATES_FAQ: FaqEntry = {
  q: "Do you supply certificates?",
  a: "Yes, on request. Ask when you order or request a quote, and we will send the certificates for your valves.",
  icon: "certificate",
};

export const MATERIALS_FAQ: FaqEntry = {
  q: "Can it be made in other materials?",
  a: "The standard valve is 316 stainless steel. HIFLUX can make it in Hastelloy, Inconel, titanium or nickel for other fluids, on request. Ask us with your fluid and pressure.",
  icon: "material",
};

/** For the valves HIFLUX publishes no CAD for. */
export const NO_CAD_FAQ: FaqEntry = {
  q: "Is there a CAD model?",
  a: "HIFLUX doesn't publish CAD files for this valve. Ask us and we will request a drawing from HIFLUX.",
  icon: "help",
};

export const FITTINGS_FAQ: FaqEntry = {
  q: "What do I connect it with?",
  a: "HIFLUX recommends its own fitting accessories (glands and collars) and tubing for the best connection. Both are in our range.",
  icon: "connection",
};
