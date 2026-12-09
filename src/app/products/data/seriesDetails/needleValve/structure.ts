import type { Structure, StructurePart } from "../types";

// Labelled structure drawings per body type. The four single-stem ones are
// HIFLUX's from hiflux.net (product-ko/images/nv/nv_sp_100*_en.gif, the
// 100,000 / 150,000 psi set; other pressures differ only in fitting detail).
// HIFLUX has none for 3-way 2-stem, so that one is the labelled cutaway from
// the needle valve catalogue (PDF page 12). Part names are as printed on each
// drawing; the explanations follow the catalogue's feature list.
const IMG = "https://pblol2.blob.core.windows.net/hiflux/Needle-valve/structure";

const SINGLE_STEM: StructurePart[] = [
  { name: "Handle", text: "Turns the stem by hand to open, close or throttle the flow." },
  { name: "Stem", text: "Non-rotating stem: it moves straight in and out, so the tip closes on the seat metal to metal without twisting, which prevents galling." },
  { name: "Stem Locking", text: "Anti-loosening device that stops the stem assembly working loose in service." },
  { name: "Valve Fixed Hole", text: "Mounting holes for fixing the valve to a panel or bracket." },
  { name: "Packing for Prevent Leakage", text: "Packing around the stem that seals it, so nothing escapes past the stem." },
  { name: "4 Types Body", text: "One 316 stainless steel block, machined as straight, angle, 3-way 1 on or 3-way 2 on pressure." },
  { name: "Connections (Fitting)", text: "Where the tube connects with a gland: sleeve type at 10,000 and 15,000 psi, cone and thread at higher pressures (NPT female on NVN models)." },
];

const drawing = (value: string, label: string, file: string) => ({
  value,
  label,
  src: `${IMG}/${file}`,
  alt: `${label} needle valve structure: handle, stem, stem locking, mounting holes, packing, body and connections`,
  parts: SINGLE_STEM,
});

export const NEEDLE_VALVE_STRUCTURE: Structure = {
  title: "Inside The Valve",
  sub: "What each part does. Follows the body type you pick above.",
  tabOption: "Body Type",
  drawings: [
    drawing("Straight", "Straight", "structure-straight.png"),
    drawing("Angle", "Angle", "structure-angle.png"),
    drawing("3-Way 1 on Pressure", "3-Way, 1 On", "structure-3-way-1-on.png"),
    drawing("3-Way 2 on Pressure", "3-Way, 2 On", "structure-3-way-2-on.png"),
    {
      value: "3-Way 2 Stem",
      label: "3-Way, 2 Stems",
      src: `${IMG}/structure-3-way-2-stem.png`,
      alt: "3-way 2-stem needle valve structure: two handles and stems, one inlet port and two outlet ports",
      parts: [
        { name: "Valve Handle", text: "One handle per stem, so each outlet is opened and closed on its own." },
        { name: "Stem", text: "Non-rotating stems that close metal to metal on their seats without twisting, which prevents galling." },
        { name: "Stem Locking", text: "Anti-loosening device on each stem assembly." },
        { name: "Valve Mounting Hole", text: "Mounting holes for fixing the valve to a panel or bracket." },
        { name: "Packing for Prevent Leakage", text: "Packing around each stem that seals it." },
        { name: "Inlet Port", text: "The single inlet that feeds both outlets." },
        { name: "Outlet Port", text: "Two outlets: run one line, and switch to the other as a by-pass for maintenance." },
        { name: "Body", text: "One 316 stainless steel block holding both stems." },
      ],
    },
  ],
};
