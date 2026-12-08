/**
 * FAQ text per category (shown by products/components/2-category/new-design/sections/CategoryFaq.tsx).
 * To add a category's FAQ, add an entry keyed by its id, e.g. "high-pressure-regulators".
 */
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
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import AirOutlinedIcon from "@mui/icons-material/AirOutlined";
import TripOriginOutlinedIcon from "@mui/icons-material/TripOriginOutlined";
import type { FaqItem } from "@/app/Common/FaqSection";

// Answers follow the HIFLUX catalogue (hiflux.net/pdf) and the certificates
// on /certifications.
export const CATEGORY_FAQS: Record<string, { title: string; items: FaqItem[] }> = {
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
  "high-pressure-regulators": {
    title: "High Pressure Regulators FAQ",
    items: [
      {
        q: "Do I need a pressure regulator or a back pressure regulator?",
        Icon: AltRouteOutlinedIcon,
        a: "Use a pressure-reducing regulator to feed a steady, lower pressure to the line after it: the GPR for supplies up to 3,000 psi, the HPR for higher ones. Use a back pressure regulator (BPR) to hold a vessel or line before it at a set pressure; it opens only to let off pressure above the set point. The ABPR is a back pressure regulator set by an air signal instead of a handle.",
      },
      {
        q: "Which seal materials can I choose?",
        Icon: TripOriginOutlinedIcon,
        a: "The GPR comes with urethane, NBR, Viton or silicone O-rings, so you can match the seal to the gas or liquid. Its body is 316L stainless steel with no threads in the wetted path, and it can be repaired on site.",
      },
      {
        q: "What temperatures do they work at?",
        Icon: ThermostatOutlinedIcon,
        a: "The GPR works from −40 °C to 100 °C. The HPR and BPR work from −55 °C to 100 °C, for both the surrounding air and the fluid.",
      },
      {
        q: "Are they suitable for sour service?",
        Icon: ScienceOutlinedIcon,
        a: (
          <>
            The HPR and BPR have NACE-compatible options for sour gas. Tell us the fluid and pressures when you{" "}
            <Link href="/contact">ask for a quote</Link> and we will confirm the right build.
          </>
        ),
      },
      {
        q: "How is the air operated back pressure regulator set?",
        Icon: AirOutlinedIcon,
        a: "The back pressure is set by the air pressure fed to its top, so it can be changed from a distance or by a controller. The 10,000 psi version works on 0 to 5 bar of air and the 20,000 psi version on 0 to 3 bar.",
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
  "lok-fittings-valves": {
    title: "LOK Fittings & Valves FAQ",
    items: [
      {
        q: "How does a LOK tube fitting seal?",
        Icon: LinkOutlinedIcon,
        a: "A LOK fitting grips the tube with two ferrules, a front ferrule and a back ferrule, as the nut is tightened. There is no threading, flaring or welding of the tube. Fittings come for 1/16\" to 1\" fractional tube and as 2 mm to 12 mm metric male connectors, with LOK, PT, NPT and AN ends.",
      },
      {
        q: "What pressure are LOK products rated to?",
        Icon: AltRouteOutlinedIcon,
        a: (
          <>
            LOK valves are rated up to 6,000 psi (413 bar), depending on the series. LOK tube is rated by size: 5,100 psi for 1/4&quot;, 3,300 psi for
            3/8&quot;, 2,600 psi for 1/2&quot; and 2,400 psi for 3/4&quot; and 1&quot;. Rate a line by its lowest part. Above that, use{" "}
            <Link href="/products/high-pressure-fittings">cone and thread fittings</Link>; the{" "}
            <Link href="/products/union-adapters/adp-lokf-f-20k">LOK to female adapter</Link> joins LOK tube fittings to a 20,000 psi port.
          </>
        ),
      },
      {
        q: "Which tube should I use with LOK fittings?",
        Icon: StraightenOutlinedIcon,
        a: "Seamless 316 stainless steel tube, bright annealed to ASTM (ASME) A269, with a hardness of HRB 80 or less. The tube must be softer than the fitting so the ferrules grip it reliably. HIFLUX LOK tube is made for this, in 1/4\" to 1\" OD.",
      },
      {
        q: "Which LOK valve do I need?",
        Icon: TuneOutlinedIcon,
        a: "Needle valves for fine flow control, ball valves for quick on/off isolation, and check valves to stop flow reversing, with adjustable or fixed cracking pressure. They come in 1/8\" to 1\", with LOK tube ends; several are panel-mountable.",
      },
      {
        q: "Are there LOK valves for high temperatures?",
        Icon: ThermostatOutlinedIcon,
        a: "Yes. The graphite-packed needle valves take up to 648 °C (1,200 °F) and up to 6,000 psi. Across the range, temperature limits run from −54 °C to 648 °C depending on the series.",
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
  "pressure-temp-flow": {
    title: "Pressure, Temperature & Flow FAQ",
    items: [
      {
        q: "Which pressure gauge type do I need?",
        Icon: TuneOutlinedIcon,
        a: "A type gauges have a direct bottom connection and screw straight into a port. J type gauges have a flush bottom connection with a front flange, for panel mounting. Both come in 60/62 mm and 100 mm dial sizes, with NPT 1/4\" or PF 3/8\" connections, and ranges from 0–20 to 0–1,000 kg/cm². C type gauges are for gas service.",
      },
      {
        q: "Why choose a glycerin-filled gauge?",
        Icon: VibrationOutlinedIcon,
        a: "The liquid filling damps the pointer, so the gauge stays readable and lasts longer on pumps, presses and other lines with vibration or pulsation. Glycerin-filled gauges work from −5 to 55 °C; silicone oil filling covers −25 to 55 °C. Unfilled gauges take −40 to 200 °C.",
      },
      {
        q: "How accurate are the gauges?",
        Icon: StraightenOutlinedIcon,
        a: "±1.5% of full scale. Case and movement are 304 stainless steel, and the dial reads in both kg/cm² and psi. As a rule of thumb, pick a range so your normal working pressure sits in the middle third of the dial.",
      },
      {
        q: "How does the thermocouple fit into a high pressure line?",
        Icon: ThermostatOutlinedIcon,
        a: (
          <>
            It screws directly into a 60,000 psi cone and thread port, such as a <Link href="/products/high-pressure-fittings">HIFLUX fitting</Link>, with its own
            sleeve and gland, so no separate parts are needed. The sensor sits in the fluid. It is a K type sensor, Ø1 or Ø1.6 mm, 150 mm long, measuring
            −100 to 500 °C. Tighten to at least 700 kgf·cm.
          </>
        ),
      },
      {
        q: "What can the air diaphragm pump move?",
        Icon: AirOutlinedIcon,
        a: "Water, oil and chemicals at up to 6 L/min, driven by clean, non-lubricated compressed air up to 7 bar. It is self-priming, can run dry, and works from 5 to 65 °C. The body is glass-filled polypropylene with a PTFE or NBR diaphragm, PT 1/4\" in and out.",
      },
      {
        q: "Can I get certificates?",
        Icon: DescriptionOutlinedIcon,
        a: (
          <>
            Yes. Material certificates are available on request: tell us what you need when you <Link href="/contact">ask for a quote</Link>. The
            manufacturer&apos;s ISO certificates are on the <Link href="/certifications">certifications</Link> page.
          </>
        ),
      },
    ],
  },
};
