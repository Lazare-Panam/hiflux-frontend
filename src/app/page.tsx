import type { Metadata } from "next";
import ContactCTA from "./Landing/ContactCTA";
import FeaturedProducts from "./Landing/FeaturedProducts";
import Hero from "./Landing/Hero";
import WhyHiflux from "./Landing/WhyHiflux";
import ServiceIcons from "./Landing/ServiceIcons";
import CategoryGrid from "./Landing/CategoryGrid";
import IndustriesSection from "./Landing/IndustryApplications";
import CertificationMembership from "./Landing/CertificationMembership";
import TechnicalService from "./Landing/TechnicalService";
import HydrogenBand from "./Landing/HydrogenBand";
import TubingAccessories from "./Landing/TubingAccessories";
import HomeFaq from "./Landing/HomeFaq";
import MoreFromRange from "./Landing/MoreFromRange";
import MembershipsBand from "./Landing/MembershipsBand";
import FactoryMosaic from "./Landing/FactoryMosaic";

const TITLE = "High-Pressure Valves & Fittings to 150,000 psi | Hiflux UK";
const DESCRIPTION =
  "Authorised UK & EU distributor for HIFLUX Co., Ltd of Daejeon. Ultra high-pressure valves, fittings and tubing rated to 150,000 psi. Material certificates available on request.";
const URL = "https://www.hiflux.uk.com";
const OG_IMAGE =
  "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/logo.png";

// Home-specific metadata. Overrides the generic site defaults in layout.tsx so
// other pages keep their own fallback title/description.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    siteName: "Hiflux UK",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    locale: "en_GB",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function Home() {
  return (
    <>
      <Hero />
      <HydrogenBand />
      <ServiceIcons />
      <CategoryGrid />
      <MembershipsBand />
      <FeaturedProducts />
      <WhyHiflux />
      <FactoryMosaic />
      <IndustriesSection />
      <TechnicalService />
      <MoreFromRange />
      <TubingAccessories />
      <CertificationMembership />
      <ContactCTA />
      <HomeFaq />
    </>
  );
}
