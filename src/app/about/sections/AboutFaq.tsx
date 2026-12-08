"use client";

import Link from "next/link";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { FaqSection, type FaqItem } from "@/app/Common/FaqSection";

// Answers come from HIFLUX's official English site (hiflux.net): Overview,
// Technical Data (Port Type, Unit Conversion, Temperature, Product Assembly,
// Tubing Connections Torque) and Certification. Checked Dec 2026.
const ITEMS: FaqItem[] = [
  {
    q: "Who makes the products Hiflux UK supplies?",
    Icon: FactoryOutlinedIcon,
    a: "HIFLUX Co., Ltd., founded in May 2010 and based in Daedeok Techno Valley, Daejeon, South Korea. HIFLUX designs, machines, assembles and inspects its valves, fittings, tubing and regulators in its own factory. Hiflux UK is its authorised distributor in the United Kingdom.",
  },
  {
    q: "What pressure ratings does the HIFLUX range cover?",
    Icon: SpeedOutlinedIcon,
    a: "HIFLUX connections come in 15,000 psi (10,000 psi for 1/2\" tube), 20,000, 30,000, 60,000, 100,000 and 150,000 psi series. Each series has its own port type, so a fitting, valve and tube from the same series connect directly.",
  },
  {
    q: "Why are ratings in psi, and what is that in bar?",
    Icon: SwapHorizOutlinedIcon,
    a: "HIFLUX lists every product pressure in psi. As a guide: 20,000 psi is about 1,378 bar, 30,000 psi about 2,068 bar, 60,000 psi about 4,136 bar, 100,000 psi about 6,894 bar and 150,000 psi about 10,342 bar.",
  },
  {
    q: "Does the working pressure change with temperature?",
    Icon: ThermostatOutlinedIcon,
    a: "Yes. HIFLUX publishes a pressure-by-temperature table for each series. For example, 1/4\" tube in the 15,000 psi series is rated 803 bar up to 37.8 °C, 776 bar at 204 °C and 679 bar at 343 °C. Tell us your operating temperature and we will check the rating for your size.",
  },
  {
    q: "How are HIFLUX tube connections made up?",
    Icon: BuildOutlinedIcon,
    a: (
      <>
        The 15,000 psi series uses a sleeve type connection: body, sleeve, gland and tube, for 1/8&quot; to 1/2&quot; tube. The higher pressure series
        use cone and thread connections. HIFLUX gives a recommended gland torque for every size, for example 280 kgf·cm for 1/4&quot; tube at
        20,000 psi. Tube, glands, sleeves and the coning and threading tools are all part of the range; see{" "}
        <Link href="/products/high-pressure-tubing">high pressure tubing</Link>.
      </>
    ),
  },
  {
    q: "Which certifications does HIFLUX hold?",
    Icon: VerifiedOutlinedIcon,
    a: (
      <>
        ISO 9001, ISO 14001 and ISO 45001, KS certification for hydrogen station needle valves (KGS-23-0003), KC certification for high pressure
        gas relief valves, and CE. Certificates are sent on request with your order; see all of them on the{" "}
        <Link href="/certifications">certifications</Link> page.
      </>
    ),
  },
];

export default function AboutFaq() {
  return <FaqSection title="Frequently Asked Questions" items={ITEMS} bg="#fff" />;
}
