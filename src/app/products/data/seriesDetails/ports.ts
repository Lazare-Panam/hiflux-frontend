import type { PortType } from "./types";

/**
 * What each HIFLUX port code means: the gland thread into the body, how the
 * tube is held and the gland's hex size (mm). From the "Port Type" pages of
 * HIFLUX's catalogues (checkvalve_en.pdf pp. 58–61, Dec 2026). Shared by every
 * family, since the codes are HIFLUX-wide. Ports the catalogue doesn't cover
 * (e.g. H3004) are left out and show their code only. Metric (M) glands at
 * 60,000 psi are not listed: our models use the inch ones.
 */
const sleeve = "Sleeve type";
const cone = "Cone and thread";
const npt = "NPT female";

export const PORT_TYPES: Record<string, PortType> = {
  H1502: { thread: '3/8"-24 UNF', connection: sleeve, glandHex: "12" },
  H1504: { thread: '1/2"-20 UNF', connection: sleeve, glandHex: "16" },
  H1506: { thread: '5/8"-18 UNF', connection: sleeve, glandHex: "17" },
  H1008: { thread: '13/16"-16 N', connection: sleeve, glandHex: "22" },
  H2004: { thread: '7/16"-20 UNF', connection: cone, glandHex: "12" },
  H2006: { thread: '9/16"-18 UNF', connection: cone, glandHex: "16" },
  H2009: { thread: '13/16"-16 N', connection: cone, glandHex: "22" },
  H2012: { thread: '3/4"-14 NPSM', connection: cone, glandHex: "30" },
  H2016: { thread: '1-3/8"-12 UNF', connection: cone, glandHex: "36" },
  H3002: { thread: '1/2"-20 UNF', connection: cone, glandHex: "13" },
  H3016: { thread: '1-3/8"-12 UNF', connection: cone, glandHex: "36" },
  H6004: { thread: '9/16"-18 UNF', connection: cone, glandHex: "16" },
  H6006: { thread: '3/4"-16 UNF', connection: cone, glandHex: "20.6" },
  H6009: { thread: '1-1/8"-12 UNF', connection: cone, glandHex: "30" },
  H10004: { thread: '9/16"-18 UNF', connection: cone, glandHex: "16" },
  H10006: { thread: '5/8"-18 UNF', connection: cone, glandHex: "20.6" },
  H10009: { thread: '1-1/8"-12 UNF', connection: cone, glandHex: "30" },
  H15006: { thread: '3/4"-16 UNF', connection: cone, glandHex: "20.6" },
  HFN02: { thread: '1/8" NPT', connection: npt },
  HFN04: { thread: '1/4" NPT', connection: npt },
  HFN06: { thread: '3/8" NPT', connection: npt },
  HFN08: { thread: '1/2" NPT', connection: npt },
  HFN12: { thread: '3/4" NPT', connection: npt },
  HFN16: { thread: '1" NPT', connection: npt },
};
