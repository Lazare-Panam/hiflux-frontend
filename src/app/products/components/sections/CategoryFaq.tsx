"use client";

import Link from "next/link";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { FaqSection, type FaqItem } from "@/app/Landing/HomeFaq";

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
};

/** The category's FAQ in the site-wide FAQ design; nothing if it has none. */
export default function CategoryFaq({ category }: { category: string }) {
  const faq = FAQS[category];
  return faq ? <FaqSection title={faq.title} items={faq.items} bg="#fff" /> : null;
}
