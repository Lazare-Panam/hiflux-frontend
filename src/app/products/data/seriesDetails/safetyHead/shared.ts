import type { FaqEntry, StructureDrawing } from "../types";

// Shared by HIFLUX's safety head and rupture disc, both "Type" values of the
// fitting accessories series (acc-ultra-150k: docs/BACKEND-HANDOVER.md A32).
// Sources, Dec 2026: HIFLUX's catalogue safetyvalve_en.pdf (p. 18, PDF page 6,
// dated 26 Dec 2025), hiflux.net (E_product1 wr_id 37–42 and their sh11sub /
// sh20sub / sh60sub / rd11sub / rd20sub / rd60sub spec pages) and
// hifluxshop.com. Where they differ, the catalogue is used (see the handover).

export const BLOB = "https://pblol2.blob.core.windows.net/hiflux";
export const IMG = `${BLOB}/safety-head`;
export const CATALOGUE = "https://hiflux.net/pdf/safetyvalve_en.pdf";

/** HIFLUX's standard burst pressures (psi, rated at 72°F), by the safety head they fit (hiflux.net rd11sub / rd20sub / rd60sub). */
export const BURST = {
  low: "1,000 to 11,500 psi in 500 psi steps",
  medium: "12,500, 15,000, 17,500, 18,000 and 20,000 psi",
  high: "22,500, 25,000, 27,000, 30,000, 32,000, 35,000, 37,500, 40,000, 45,000, 50,000, 55,000 and 60,000 psi",
};

/** HIFLUX's numbered cutaway (catalogue p. 18): the same six parts for both, with the text aimed at the part each page sells. */
export function cutaway(disc: boolean): StructureDrawing {
  return {
    value: "",
    label: disc ? "Rupture Disc" : "Safety Head",
    src: `${IMG}/structure/cutaway-numbered.png`,
    alt: "Safety head cutaway with the rupture disc in place, parts 1 to 6",
    wide: true,
    parts: [
      { name: "Inlet Port", text: "Connects to the system being protected, through HIFLUX's high pressure port for the head's pressure and tube size." },
      { name: "Body", text: "The 316 stainless steel housing. The disc sits in it, against the support seal." },
      {
        name: "Rupture Disc",
        text: disc
          ? "The part sold here: a thin domed disc that bursts when the pressure passes its burst pressure, releasing the pressure through the outlet."
          : "Bought separately, for the burst pressure you need. It bursts when the pressure passes that, releasing the pressure through the outlet.",
      },
      { name: "Rupture Support Seal", text: "Holds the disc and seals it, so the head is sealed and leak-free until the disc bursts." },
      { name: "Connector", text: "Screws into the body, holding the support seal and disc in place." },
      { name: "Outlet Port", text: "3/8\" NPT, so a vent line can take the released pressure somewhere safe." },
    ],
  };
}

/** HIFLUX's "Consideration of selection" and when to use one (hiflux.net and the shop). */
export const CHOOSING_FAQ: FaqEntry = {
  q: "When should I use a safety head and rupture disc?",
  a: "HIFLUX recommends them where the pressure can rise quickly, where nothing may leak before the pressure is released, and where the system must be relieved in a short time. To choose the disc, HIFLUX looks at the set pressure, the fluid and the operating conditions: static pressure, back pressure or pulsating pressure. Tell us about your system and we will check it.",
  icon: "help",
};

export const REPLACE_FAQ: FaqEntry = {
  q: "How often should the disc be replaced?",
  a: "A burst disc must be replaced before the system runs again. HIFLUX also recommends replacing discs regularly where they face corrosion, metal fatigue or repeated pressure cycles.",
  icon: "help",
};

export const CERTIFICATES_FAQ: FaqEntry = {
  q: "Do you supply certificates?",
  a: "Yes, on request. Ask when you order or request a quote, and we will send the certificates for your parts.",
  icon: "certificate",
};
