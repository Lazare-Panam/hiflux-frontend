"use client";

import Link from "next/link";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import VibrationOutlinedIcon from "@mui/icons-material/VibrationOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import CallSplitOutlinedIcon from "@mui/icons-material/CallSplitOutlined";
import ContentCutOutlinedIcon from "@mui/icons-material/ContentCutOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import { FaqSection, type FaqItem } from "@/app/Common/FaqSection";

// FAQ per category. Answers follow the HIFLUX catalogue (hiflux.net/pdf) and
// the certificates on /certifications. Kept in a client file because the
// items carry icon components.
const FAQS: Record<string, { title: string; items: FaqItem[] }> = {
  "high-pressure-valves": {
    title: "High Pressure Valves FAQ",
    items: [
      {
        q: "Which type of high pressure valve do I need?",
        Icon: AltRouteOutlinedIcon,
        a: "Needle valves shut off or regulate flow by hand. Check valves stop reverse flow. Ball valves give a quick quarter-turn on/off or switch between lines. Air operated valves open and close remotely. Relief valves, safety heads and rupture discs protect a system from overpressure, and special valves cover control and other duties.",
      },
      {
        q: "Which materials are available?",
        Icon: ScienceOutlinedIcon,
        a: "316 stainless steel is standard. Hastelloy (or Hastelloy C276 wetted parts), Inconel 600, 625 and 825, Nickel 200 and titanium are available on request. The material is the letter after the type in the part number, e.g. S for 316.",
      },
      {
        q: "Are HIFLUX valves suitable for hydrogen?",
        Icon: LocalGasStationOutlinedIcon,
        a: (
          <>
            Yes. The HRS needle valves (1/4&quot; to 3/4&quot;, H70) are KS-certified by Korea Gas Safety Corporation to KS B ISO 19880-3
            and are tested at refuelling stations. See the hydrogen catalogue above, or our{" "}
            <Link href="/applications#hydrogen-refuelling">hydrogen refuelling</Link> page.
          </>
        ),
      },
      {
        q: "Which body types are there?",
        Icon: ViewInArOutlinedIcon,
        a: "Needle valves come straight, angle, 3-way/1-on and 3-way/2-on, plus a 3-way 2-stem version. Ball valves come 2-way, 3-way switching and 3-way diverting. Pick the body in the configurator of each series.",
      },
      {
        q: "Do valves come with certificates?",
        Icon: DescriptionOutlinedIcon,
        a: (
          <>
            Material certificates are available on request: tell us which documents you need when you order or{" "}
            <Link href="/contact">ask for a quote</Link>. The manufacturer&apos;s ISO, KS, PED and ATEX certificates are on the{" "}
            <Link href="/certifications">certifications</Link> page.
          </>
        ),
      },
    ],
  },
  "high-pressure-fittings": {
    title: "High Pressure Fittings FAQ",
    items: [
      {
        q: "What is the difference between a fitting and a fitting accessory?",
        Icon: ViewInArOutlinedIcon,
        a: "The fitting is the body: elbow, tee or cross. Each connection also needs an accessory set: a gland, plus a sleeve below 20,000 psi or a collar from 20,000 psi up. Glands, sleeves and collars are supplied as matched sets, and parts do not cross the 20,000 psi split.",
      },
      {
        q: "Which connection does each pressure use?",
        Icon: LinkOutlinedIcon,
        a: (
          <>
            10,000 and 15,000 psi use a gland and sleeve on a 24° cone. 20,000 psi and above use a gland, collar and coned and threaded
            tube on a 60° cone. Above 20,000 psi the collar thread is left-hand while the gland threads into the body right-hand. See the
            connections table above, or the <Link href="/news/high-pressure-cone-and-thread-fittings-guide">cone and thread fittings guide</Link>.
          </>
        ),
      },
      {
        q: "Are there fittings for vibration and pulsation?",
        Icon: VibrationOutlinedIcon,
        a: "Yes. Anti-vibration sets are available at 20,000 psi (1/4\" to 1\") and 60,000 psi (1/4\" to 9/16\"). They add a collet to the joint, and the part numbers end in -AV. Use them downstream of pumps and compressors, and clamp the tube run as well.",
      },
      {
        q: "What material and temperature range?",
        Icon: ScienceOutlinedIcon,
        a: "Fittings and manifold blocks are cold-worked 316 stainless steel, for -423 °F (-252 °C) to 1200 °F (649 °C). Manifold blocks come in 4, 5 and 6-way, and other sizes or specifications can be made to order.",
      },
      {
        q: "Do fittings come with certificates?",
        Icon: DescriptionOutlinedIcon,
        a: (
          <>
            Material certificates are available on request: tell us which documents you need when you order or{" "}
            <Link href="/contact">ask for a quote</Link>. The manufacturer&apos;s ISO certificates are on the{" "}
            <Link href="/certifications">certifications</Link> page.
          </>
        ),
      },
    ],
  },
  "union-adapters": {
    title: "Unions & Adapters FAQ",
    items: [
      {
        q: "Do I need a union or an adapter?",
        Icon: CallSplitOutlinedIcon,
        a: "A union has a female port at each end and joins two tubes. An adapter changes the connection at a port: male to male, male to female, or LOK tube fitting to cone and thread. A bulkhead union takes a tube line through a panel or wall.",
      },
      {
        q: "How do I choose each side?",
        Icon: LinkOutlinedIcon,
        a: "Pick each side to match what it connects to. Cone and thread sides are listed by pressure class and tube size with a port code: H2004 is 20,000 psi, 1/4\" tube. Sides can also be NPT pipe thread from 1/8\" to 1\". Both sides can be the same size and class, or different.",
      },
      {
        q: "What pressure does an adapter between two classes take?",
        Icon: AltRouteOutlinedIcon,
        a: "Rate the joint by its lower side. A 60,000 psi to 20,000 psi adapter is a 20,000 psi joint, and an NPT side limits it to the NPT rating. Use the higher class only on the side that needs it.",
      },
      {
        q: "Which sizes do the bulkhead and LOK adapters come in?",
        Icon: ViewInArOutlinedIcon,
        a: (
          <>
            Bulkhead unions come in 1/8&quot; to 1&quot; tube at 10,000 to 60,000 psi, including NPT versions. The{" "}
            <Link href="/products/union-adapters/adp-lokf-f-20k">LOK to female adapter</Link> joins 1/8&quot; to 1&quot; LOK tube fittings to a
            20,000 psi cone and thread port from 1/4&quot; to 1&quot;.
          </>
        ),
      },
      {
        q: "Can I get certificates?",
        Icon: DescriptionOutlinedIcon,
        a: (
          <>
            Yes. Material certificates are available on request: tell us what you need when you{" "}
            <Link href="/contact">ask for a quote</Link>. The manufacturer&apos;s ISO certificates are on the{" "}
            <Link href="/certifications">certifications</Link> page.
          </>
        ),
      },
    ],
  },
  "high-pressure-tubing": {
    title: "High Pressure Tubing FAQ",
    items: [
      {
        q: "Should I buy tube or nipples?",
        Icon: CallSplitOutlinedIcon,
        a: "Both fit the same fittings and valves; the difference is who prepares the ends. Tube comes plain and is coned and threaded on site with a HIFLUX tooling set, so you can cut exact lengths and rework a rig. Nipples arrive coned and threaded at both ends in the length you order, with no tooling needed. If you are new to cone and thread, start with nipples.",
      },
      {
        q: "How are tube ends prepared?",
        Icon: ContentCutOutlinedIcon,
        a: (
          <>
            The coning tool cuts the cone on the tube end and the threading tool cuts the left-hand thread for the collar. The reseating tool
            repairs damaged seats in fittings and valves. Cutters, collets, dies and guide bushings are sold as spares and fit 1/4&quot;, 3/8&quot;
            and 9/16&quot; tube at 20,000 and 60,000 psi. See the <Link href="/products/high-pressure-tubing/tool-coning">tooling set</Link>.
          </>
        ),
      },
      {
        q: "Which lengths are available?",
        Icon: StraightenOutlinedIcon,
        a: "Tube comes in 3, 4 and 6 metre lengths. Nipples come from 2.75\" to 12\" long, depending on size and pressure. For other lengths, ask us for a quote.",
      },
      {
        q: "How do I stop tube vibrating?",
        Icon: VibrationOutlinedIcon,
        a: "Small-bore tube under cycling pressure fatigues at the thread root. Tube supports clamp one, two or three tubes to the frame (aluminium AL6061, supplied with M4 bolts). Anti-vibration fitting sets protect the joint itself. On a pump or compressor circuit, use both.",
      },
      {
        q: "Can tube be pressure tested or certified?",
        Icon: DescriptionOutlinedIcon,
        a: (
          <>
            Yes. HIFLUX can carry out a hydrostatic pressure test to suit your working pressure, and material certificates are available on
            request: tell us what you need when you <Link href="/contact">ask for a quote</Link>. The manufacturer&apos;s ISO certificates are on
            the <Link href="/certifications">certifications</Link> page.
          </>
        ),
      },
    ],
  },
};

/** The category's FAQ in the site-wide FAQ design; nothing if it has none. */
export default function CategoryFaq({ category }: { category: string }) {
  const faq = FAQS[category];
  return faq ? <FaqSection title={faq.title} items={faq.items} bg="#fff" /> : null;
}
