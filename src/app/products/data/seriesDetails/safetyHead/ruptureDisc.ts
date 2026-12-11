import type { SeriesDetails } from "../types";
import { BURST, CERTIFICATES_FAQ, CHOOSING_FAQ, cutaway, IMG, REPLACE_FAQ } from "./shared";

/**
 * Rupture disc (series acc-ultra-150k, Type "Rupture Disc"): the burst disc
 * that goes in a safety head. We sell it as one part, "RD"; the burst
 * pressure is given with the order (docs/BACKEND-HANDOVER.md A32).
 */
export const RUPTURE_DISC: SeriesDetails = {
  structure: {
    title: "Inside The Safety Head",
    sub: "Where the disc sits: HIFLUX's safety head cutaway (catalogue p. 18). Below, the burst pressures HIFLUX makes.",
    tabOption: "Type",
    drawings: [
      {
        ...cutaway(true),
        handle: {
          title: "Standard Burst Pressures",
          src: `${IMG}/structure/rupture-discs.png`,
          alt: "HIFLUX rupture discs, front and back",
          text: "HIFLUX makes the disc for one burst pressure, rated at 72°F (22°C), to ±10%. Tell us the burst pressure when you order. The disc is 15 to 16 mm across.",
          steps: [`For the 15,000 psi safety heads: ${BURST.low}.`, `For the 20,000 psi safety heads: ${BURST.medium}.`, `For the 60,000 psi safety heads: ${BURST.high}.`],
          maxWidth: 300,
        },
      },
    ],
  },
  faq: {
    title: "Rupture Disc Questions",
    items: [
      {
        q: "What does a rupture disc do?",
        a: "It is a thin disc that seals the safety head until the pressure passes its burst pressure. Then it bursts and the safety head releases the pressure quickly through its outlet, protecting the equipment from damage or explosion.",
        icon: "help",
      },
      {
        q: "How do I order the burst pressure I need?",
        a: "Tell us the burst pressure when you order or request a quote, or ask us first. HIFLUX makes each disc for one of its standard burst pressures, listed under Inside The Safety Head.",
        icon: "quote",
      },
      {
        q: "Which safety head does it fit?",
        a: `The head must be rated for the disc: ${BURST.low} discs fit the 15,000 psi heads, ${BURST.medium} the 20,000 psi heads, and ${BURST.high} the 60,000 psi heads. The safety head is sold separately, under Safety Head on this page.`,
        icon: "connection",
      },
      {
        q: "How accurate is the burst pressure?",
        a: "HIFLUX makes its discs to ±10% of the stated burst pressure. Allow for this when you choose it; ask us if you are unsure.",
        icon: "body",
      },
      CHOOSING_FAQ,
      REPLACE_FAQ,
      {
        q: "What is it made of?",
        a: "316 stainless steel, except the 1,000 psi disc, which HIFLUX makes in nickel.",
        icon: "material",
      },
      CERTIFICATES_FAQ,
    ],
  },
};
