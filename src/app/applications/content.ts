// The Applications page's content: FAQ answers, videos, the "in focus"
// blocks, the industry lists and which product page each component links to.
// The five applications themselves (hydrogen, wellhead...) are in ./data.ts.
// Change wording here; the files in ./sections decide how it looks.
import { guideSlug } from "@/app/news/data/posts/applications";
import type { Application } from "./data";

// Component name (from each page's "What we supply" table) -> the series or
// category page it links to. Names without a match are shown unlinked.
const P = "/products";
export const COMPONENT_LINKS: [RegExp, string][] = [
  [/needle valve/i, `${P}/high-pressure-valves/ndl-ultra-100k`],
  [/check valve/i, `${P}/high-pressure-valves/chk-ultra-100k`],
  [/air operated/i, `${P}/high-pressure-valves/aov-nc-60k`],
  [/relief valve/i, `${P}/high-pressure-valves/saf-rel-factory-60k`],
  [
    /gauge valve|bleed valve|double block|high temperature valve/i,
    `${P}/high-pressure-valves/spc-ctrl-75k`,
  ],
  [/cone and thread fittings/i, `${P}/high-pressure-fittings/fit-ultra-150k`],
  [/manifold/i, `${P}/high-pressure-fittings/mfb-high-60k`],
  [/tooling/i, `${P}/high-pressure-tubing/tool-coning`],
  [/tube support/i, `${P}/high-pressure-tubing/sup-3line`],
  [/tube|nipple/i, `${P}/high-pressure-tubing`],
  [/regulator/i, `${P}/high-pressure-regulators`],
  [/gauges? and thermocouple/i, `${P}/pressure-temp-flow`],
];
export const linkFor = (name: string) =>
  COMPONENT_LINKS.find(([re]) => re.test(name))?.[1];

export function components(app: Application) {
  const t = app.blocks.find(
    (b) => b.type === "table" && b.heading === "What we supply",
  );
  return t && t.type === "table" ? t.rows : [];
}

export const FAQ = [
  {
    q: "Are HIFLUX components suitable for hydrogen?",
    a: "Yes. HIFLUX makes valves and fittings for hydrogen refuelling stations, including KS-certified H70 manual valves (certificate KGS-23-0003), in cold-formed 316 stainless steel with metal-to-metal cone and thread connections.",
  },
  {
    q: "What is a cone and thread connection?",
    a: "A metal-to-metal seal made by a coned tube end seated in a matching cone in the fitting, held by a gland and collar on a left-hand thread. It needs no elastomer, holds to 150,000 psi and can be broken and remade, which is why test rigs and high-temperature lines use it.",
  },
  {
    q: "Which materials are available besides 316 stainless?",
    a: "316 stainless steel is standard. Hastelloy, Inconel 600/625/825, Nickel 200 and titanium are available where the media or temperature requires them. Send us the media and we will advise.",
  },
  {
    q: "Do you supply material certificates?",
    a: "Yes. Manufacturer material certification, traceable to the batch, is available on request. Tell us the documents you need when you enquire.",
  },
  {
    q: "What do you need from me to quote?",
    a: "The working pressure, temperature range, media, tube size and connection type, and the quantity. A part number or bill of materials is ideal if you have one.",
  },
];

// Each photo's own width / height, so it shows whole with no cropping.
export const PHOTO_RATIO: Record<string, number> = {
  "hydrogen-refuelling": 1800 / 1401,
  "wellhead-pressure-control": 1800 / 1440,
  "research-and-testing": 1800 / 1277,
  "chemical-processing": 1800 / 1200,
  "power-generation": 1800 / 1349,
};
export const CATALOGUE =
  "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";
export const CHECKLIST = [
  "Media (gas or liquid, and what it is)",
  "Working pressure and temperature",
  "Tube size and connection type",
  "Manual, air operated or automated",
  "Certificates and documents you need",
];

// Videos from the internet showing the kind of plant each application covers
// (none are HIFLUX's own). Each plays in place from YouTube when clicked.

export type Clip = { id: string; title: string; text: string; source: string; slug: string };
export const VIDEO_GROUPS: { heading: string; clips: Clip[] }[] = [
  {
    heading: "In use in oil, gas and process plants",
    clips: [
      {
        id: "HFUckdrdRYM",
        title: "Wellhead pressure control",
        text: "A production well pad: wellheads, trees and the small-bore control lines around them.",
        source: "iMakerXR",
        slug: "wellhead-pressure-control",
      },
      {
        id: "5HNreOfr7Uk",
        title: "Chemical processing",
        text: "A tour of an ethylene plant, where process lines, sampling and instrumentation run at pressure.",
        source: "Mitsui Chemicals Group",
        slug: "chemical-processing",
      },
    ],
  },
  {
    heading: "In use in hydrogen, energy and research",
    clips: [
      {
        id: "-vgIIs0CGqw",
        title: "Hydrogen refuelling",
        text: "Filling a fuel cell car at 700 bar (H70), the pressure class of HIFLUX's KS-certified hydrogen valves.",
        source: "Toyota USA",
        slug: "hydrogen-refuelling",
      },
      {
        id: "ZQzg5hPeGi0",
        title: "Power generation",
        text: "Inside a combined cycle power plant: gas and steam turbines, and the high-temperature lines between them.",
        source: "EDF",
        slug: "power-generation",
      },
      {
        id: "1DXvuhUnXeA",
        title: "Research and testing",
        text: "TÜV SÜD's hydrogen test laboratory, where components are pressure-cycled and leak tested.",
        source: "TÜV SÜD",
        slug: "research-and-testing",
      },
    ],
  },
];

// Two "in focus" blocks: text panel beside a video, alternating sides.
export const FOCUS = [
  {
    heading: "Hydrogen in focus",
    video: { id: "1JTkWeB9Z6E", title: "How a hydrogen fuelling station works", source: "ReneEnergy" },
    blocks: [
      {
        h: "700 bar means zero tolerance for leaks",
        t: "A hydrogen station compresses, stores, cools and dispenses gas at up to 900 bar. Every joint between the compressor and the nozzle has to stay tight through constant pressure cycling and temperatures down to −40 °C.",
      },
      {
        h: "HIFLUX components for your station",
        t: "Cold-formed 316 stainless valves and cone and thread fittings with metal-to-metal seals, including KS-certified H70 manual valves (certificate KGS-23-0003). No elastomers to permeate, harden or blow out.",
      },
    ],
    href: `/news/${guideSlug("hydrogen-refuelling")}`,
  },
  {
    heading: "Process industry in focus",
    video: { id: "I3ELnek14LI", title: "Petrochemical plant process animation", source: "Luxxion" },
    blocks: [
      {
        h: "High pressure in the process industry",
        t: "Reactor feeds, chemical injection, sampling and analyser lines all carry aggressive media at pressure. Fittings must hold through thermal cycling and vibration, and stay serviceable during shutdowns.",
      },
      {
        h: "HIFLUX components for your plant",
        t: "Needle, check and relief valves, manifold blocks and cone and thread fittings in 316 stainless, with Hastelloy, Inconel and titanium available where the media demands it.",
      },
    ],
    href: `/news/${guideSlug("chemical-processing")}`,
  },
];
export const VIDEO_COUNT = VIDEO_GROUPS.reduce((n, g) => n + g.clips.length, 0) + FOCUS.length;


// Wider list of where high-pressure valves and fittings are used. Entries
// with a slug jump to that application further down this page.
export const INDUSTRIES: [string, string?][][] = [
  [
    ["Hydrogen refuelling stations", "hydrogen-refuelling"],
    ["Fuel cell and electrolyser test benches"],
    ["Oil and gas wellheads", "wellhead-pressure-control"],
    ["Chemical injection skids"],
    ["Petrochemical plants and refineries", "chemical-processing"],
    ["Offshore platforms"],
  ],
  [
    ["Power stations and steam lines", "power-generation"],
    ["University and R&D laboratories", "research-and-testing"],
    ["Hydraulic and pressure test rigs"],
    ["Waterjet cutting"],
    ["Autoclaves and pressure vessels"],
    ["Supercritical CO₂ extraction"],
  ],
];
const HN = "https://pblol2.blob.core.windows.net/hiflux/hiflux-net";
export const INDUSTRY_PHOTOS = [
  { src: `${HN}/feature/test-rig-manifold.jpg`, alt: "HIFLUX manifold blocks and tubing on a high-pressure rig" },
  { src: `${HN}/lab/lab-test-03.jpg`, alt: "High-pressure test equipment in a laboratory" },
];
