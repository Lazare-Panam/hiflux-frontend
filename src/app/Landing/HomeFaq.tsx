"use client";

import Link from "next/link";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { FaqSection, type FaqItem } from "../Common/FaqSection";

// "Hiflux UK FAQ" (Schwer's online store FAQ): plain accordion on a grey band.
// Every answer restates information already published elsewhere on the site;
// nothing new is promised (no delivery times, payment terms or prices).
const FAQS: FaqItem[] = [
  {
    q: "How do I order?",
    Icon: ShoppingCartOutlinedIcon,
    a: (
      <>
        Standard items with an online price can be added to your cart in the <Link href="/shop">shop</Link>. For projects,
        larger quantities or items without a price, send us an <Link href="/contact">enquiry</Link> and we will quote.
      </>
    ),
  },
  {
    q: "Are you an authorised HIFLUX distributor?",
    Icon: VerifiedUserOutlinedIcon,
    a: "Yes. Hiflux UK is the authorised UK and EU distributor for HIFLUX Co., Ltd of Daejeon, South Korea, and supplies genuine HIFLUX product.",
  },
  {
    q: "Do products come with certificates?",
    Icon: DescriptionOutlinedIcon,
    a: (
      <>
        Manufacturer material certificates, traceable to the batch, are available on request. Tell us which documents
        you need when you order. Company certificates can be downloaded on our{" "}
        <Link href="/certifications">certifications page</Link>.
      </>
    ),
  },
  {
    q: "What pressure ratings do you cover?",
    Icon: SpeedOutlinedIcon,
    a: "Cone and thread valves, fittings and tubing from 10,000 to 150,000 psi, regulators up to 20,000 psi and LOK double-ferrule fittings and valves up to 6,000 psi.",
  },
  {
    q: "Which materials are available?",
    Icon: ScienceOutlinedIcon,
    a: "316 stainless steel as standard, with Hastelloy, Inconel 600/625/825, Nickel 200 and Titanium available where the service requires them.",
  },
  {
    q: "How quickly will you reply?",
    Icon: ScheduleOutlinedIcon,
    a: "We usually reply within one working day, and lead times are quoted up front with your quote.",
  },
  {
    q: "Do you supply outside the UK?",
    Icon: PublicOutlinedIcon,
    a: "Yes. We supply and support customers and projects across the UK and the EU.",
  },
  {
    q: "Where can I download the catalogue?",
    Icon: MenuBookOutlinedIcon,
    a: (
      <>
        The full HIFLUX catalogue is available as a{" "}
        <a href="https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf" target="_blank" rel="noopener noreferrer">
          PDF download
        </a>
        .
      </>
    ),
  },
  {
    q: "Can I return an item?",
    Icon: AssignmentReturnOutlinedIcon,
    a: (
      <>
        Please see our <Link href="/returns-policy">delivery and returns policy</Link> for details.
      </>
    ),
  },
  {
    q: "Who should I contact with a question?",
    Icon: SupportAgentOutlinedIcon,
    a: (
      <>
        Email <a href="mailto:sales@hiflux.uk.com">sales@hiflux.uk.com</a> or call <a href="tel:+447369243459">+44 7369 243459</a>.
      </>
    ),
  },
];

export default function HomeFaq() {
  return <FaqSection title="Hiflux UK FAQ" items={FAQS} />;
}
