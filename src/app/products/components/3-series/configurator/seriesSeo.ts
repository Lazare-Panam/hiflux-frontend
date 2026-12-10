// Per-series <title>, meta description and H1 (from the Hike SEO review, Nov 2026).
// Plain module (no React) so both the server layout and the client page can import it.
// Series not listed here fall back to their SERIES_BRIDGE name.
import { SERIES_BRIDGE } from "@/api/seriesBridge";

export interface SeriesSeo {
  title: string;
  description: string;
  h1: string;
}

export const SERIES_SEO: Record<string, SeriesSeo> = {
  "ball-med-20k": {
    title: "Medium Pressure Ball Valves 20,000 psi Series – Hiflux",
    description:
      "HIFLUX ball valves to 20,000 psi: trunnion ball, PEEK seats, 2-way shut-off and 3-way switching, for 1/4\" to 9/16\" tube or NPT female, 316 stainless.",
    h1: "Medium Pressure Ball Valves – 20,000 psi",
  },
  "chk-ultra-100k": {
    title: "Ultra High Pressure Check Valves 100,000 psi CHK Ultra 100K Series – Hiflux",
    description:
      "Ultra-high-pressure check valves rated to 100,000 psi, engineered for reliable reverse-flow protection with UNF cone-and-thread sealing in critical systems.",
    h1: "Ultra High Pressure Check Valves – 100,000 psi",
  },
  "ndl-ultra-100k": {
    title: "NDL Ultra 100K Needle Valves 100,000 psi High Pressure Series – Hiflux",
    description:
      "Ultra high pressure needle valves rated to 100,000 psi, with UNF cone-and-thread connections for hydraulic test, hydrogen and research systems.",
    h1: "Ultra High Pressure Needle Valves – 100,000 psi",
  },
  // Written 3 Dec 2026 from the API series data and the HIFLUX catalogues; no
  // unconfirmed figures (no temperatures, no H1008 15,000 psi).
  "aov-nc-60k": {
    title: "HIFLUX Air Operated Valves, Normally Closed | Hiflux UK",
    description:
      "HIFLUX normally closed air operated valves from 10,000 to 60,000 psi: straight, angle and 3-way bodies for 1/8\" to 9/16\" tube, in 316 stainless steel.",
    h1: "Air Operated Valves, Normally Closed – Up To 60,000 psi",
  },
  "saf-rel-factory-60k": {
    title: "HIFLUX Factory Set Relief Valves to 60,000 psi | Hiflux UK",
    description:
      "HIFLUX relief valves set at the factory to your pressure, from 11,000 to 60,000 psi, then sealed with a pressure tag. 316 stainless steel, UK supply.",
    h1: "Factory Set Relief Valves – 11,000 To 60,000 psi",
  },
  "spc-ctrl-75k": {
    title: "HIFLUX Special Valves: DBB, Control & Relief | Hiflux UK",
    description:
      "HIFLUX special valves: double block and bleed, bleed, control, high temperature, wellhead gauge and field adjustable or proportional relief valves.",
    h1: "Special Valves – Bleed, DBB, Control And Relief Valves",
  },
  "fit-ultra-150k": {
    title: "HIFLUX High Pressure Elbows, Tees & Crosses | Hiflux UK",
    description:
      "HIFLUX cone-and-thread elbows, tees and crosses from 10,000 to 150,000 psi, for 1/8\" to 1\" tube. 316 stainless steel, supplied in the UK and EU.",
    h1: "High Pressure Fittings – Elbows, Tees And Crosses To 150,000 psi",
  },
  "acc-ultra-150k": {
    title: "HIFLUX Glands, Collars, Plugs & Safety Heads | Hiflux UK",
    description:
      "HIFLUX glands, collars, sleeves, plugs, anti-vibration assemblies, safety heads and rupture discs for cone-and-thread connections up to 150,000 psi.",
    h1: "High Pressure Fitting Accessories – Up To 150,000 psi",
  },
  "mfb-high-60k": {
    title: "HIFLUX High Pressure Manifold Blocks | Hiflux UK",
    description:
      "HIFLUX 4, 5 and 6-way manifold blocks with cone-and-thread ports up to 60,000 psi, for 1/8\" to 1\" tube. 316 stainless steel, UK and EU supply.",
    h1: "High Pressure Manifold Blocks – 4, 5 And 6-Way",
  },
  "cap-high-60k": {
    title: "HIFLUX High Pressure Tube Caps to 60,000 psi | Hiflux UK",
    description:
      "HIFLUX tube caps for coned and threaded high pressure tube, up to 60,000 psi, sizes 1/8\" to 1\". 316 stainless steel, supplied in the UK and EU.",
    h1: "High Pressure Tube Caps – Up To 60,000 psi",
  },
  "tube-ultra-100k": {
    title: "HIFLUX High Pressure Tubing to 100,000 psi | Hiflux UK",
    description:
      "HIFLUX 316 stainless steel high pressure tubing from 11,500 to 100,000 psi, 1/8\" to 1\" OD, in 3, 4 and 6 metre lengths. Supplied in the UK and EU.",
    h1: "High Pressure Tubing – Up To 100,000 psi",
  },
  "nip-ultra-100k": {
    title: "HIFLUX High Pressure Nipples, 20k & 60k psi | Hiflux UK",
    description:
      "HIFLUX coned and threaded nipples for 20,000 and 60,000 psi, 1/4\" to 9/16\" tube, in lengths from 2.75\" to 12\". 316 stainless steel, UK supply.",
    h1: "High Pressure Nipples – 20,000 And 60,000 psi",
  },
  "tool-coning": {
    title: "HIFLUX Coning & Threading Tool Sets | Hiflux UK",
    description:
      "HIFLUX coning and threading tool sets, spare cutters and collets, guide bushings and reseating tools for 1/4\" to 9/16\" tube at 20,000 and 60,000 psi.",
    h1: "High Pressure Coning And Threading Tools",
  },
  "sup-3line": {
    title: "HIFLUX High Pressure Tube Supports | Hiflux UK",
    description:
      "HIFLUX tube supports for one, two or three lines of 1/4\" to 9/16\" high pressure tube: 316 stainless steel with a polymer insert. UK and EU supply.",
    h1: "High Pressure Tube Supports – 1, 2 And 3 Line",
  },
  "unn-ff-60k": {
    title: "HIFLUX High Pressure Unions, Female to Female | Hiflux UK",
    description:
      "HIFLUX female to female unions joining cone-and-thread and NPT ports, up to 60,000 psi, including unions between pressure classes. 316 stainless steel.",
    h1: "High Pressure Unions, Female To Female – Up To 60,000 psi",
  },
  "adp-mm-60k": {
    title: "HIFLUX High Pressure Adapters, Male to Male | Hiflux UK",
    description:
      "HIFLUX male to male adapters between cone-and-thread and NPT connections, up to 60,000 psi. 316 stainless steel; other alloys on request. UK supply.",
    h1: "High Pressure Adapters, Male To Male – Up To 60,000 psi",
  },
  "adp-mf-60k": {
    title: "HIFLUX High Pressure Adapters, Male to Female | Hiflux UK",
    description:
      "HIFLUX male to female adapters between cone-and-thread and NPT connections, up to 60,000 psi, across pressure classes. 316 stainless steel, UK supply.",
    h1: "High Pressure Adapters, Male To Female – Up To 60,000 psi",
  },
  "adp-bulkhead-60k": {
    title: "HIFLUX High Pressure Bulkhead Unions | Hiflux UK",
    description:
      "HIFLUX bulkhead unions with lock nut for panel mounting, cone-and-thread or NPT, up to 60,000 psi and 1/8\" to 1\" tube. 316 stainless steel, UK supply.",
    h1: "High Pressure Bulkhead Unions – Up To 60,000 psi",
  },
  "adp-lokf-f-20k": {
    title: "HIFLUX LOK to Cone-and-Thread Adapters | Hiflux UK",
    description:
      "HIFLUX adapters from 1/8\" to 1\" LOK tube fittings to a 20,000 psi female cone-and-thread port, in 316 stainless steel. Supplied in the UK and EU.",
    h1: "LOK To Female Cone-And-Thread Adapters – 20,000 psi",
  },
  "bpr-15000": {
    title: "HIFLUX BPR Back Pressure Regulators | Hiflux UK",
    description:
      "HIFLUX BPR back pressure regulators from 800 to 15,000 psi, in 316 stainless steel, with versions for CO2. Supplied in the UK and EU by Hiflux UK.",
    h1: "BPR Back Pressure Regulators – 800 To 15,000 psi",
  },
  "hpr-10000": {
    title: "HIFLUX HPR High Pressure Regulators | Hiflux UK",
    description:
      "HIFLUX HPR pressure reducing regulators from 2,000 to 15,000 psi, in 316 stainless steel, with versions for CO2. Supplied in the UK and EU.",
    h1: "HPR High Pressure Regulators – 2,000 To 15,000 psi",
  },
  "abpr-10000": {
    title: "HIFLUX ABPR Air Operated Back Pressure Regulator | Hiflux UK",
    description:
      "HIFLUX ABPR back pressure regulators set by air pressure, for 1/4\" to 1/2\" tube, ABPR-10000 and ABPR-20000. 316 stainless steel, supplied in the UK and EU.",
    h1: "ABPR Air Operated Back Pressure Regulators",
  },
  "lok-valves": {
    title: "HIFLUX LOK Needle, Ball & Check Valves | Hiflux UK",
    description:
      "HIFLUX LOK instrumentation needle, ball and check valves up to 6,000 psi, with LOK tube, NPT and PT ends. 316 stainless steel, supplied in the UK and EU.",
    h1: "LOK Valves – Needle, Ball And Check Valves",
  },
  "lok-tube": {
    title: "HIFLUX LOK Instrumentation Tube, 316 SS | Hiflux UK",
    description:
      "HIFLUX 316 stainless steel instrumentation tube to ASTM A269, bright annealed, 1/4\" to 1\" OD, rated from 2,400 to 5,100 psi by size. UK and EU supply.",
    h1: "LOK Instrumentation Tube – 316 Stainless Steel",
  },
  "lok-tube-fittings": {
    title: "HIFLUX LOK Two-Ferrule Tube Fittings | Hiflux UK",
    description:
      "HIFLUX LOK two-ferrule tube fittings from 1/16\" to 1\": connectors, unions, reducers, caps, plugs, ferrules and nuts, with NPT, PT and AN ends.",
    h1: "LOK Two-Ferrule Tube Fittings – 1/16\" To 1\"",
  },
  "pressure-gauge": {
    title: "HIFLUX Stainless Steel Pressure Gauges | Hiflux UK",
    description:
      "HIFLUX 316 stainless steel pressure gauges from 0–20 to 0–1,000 kgf/cm² (about 14,200 psi): bottom, flush and gas types, 1/4\" NPT or 3/8\" PF connection.",
    h1: "Stainless Steel Pressure Gauges",
  },
};

/** H1 text for a series: the reviewed heading, else the series name. */
export function seriesHeading(seriesId: string): string | undefined {
  return SERIES_SEO[seriesId]?.h1 ?? SERIES_BRIDGE[seriesId]?.name;
}
