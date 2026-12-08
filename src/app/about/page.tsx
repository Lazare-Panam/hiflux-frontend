import type { Metadata } from "next";
import { Box } from "@mui/material";
import ProductIndexSection from "./ProductIndexSection";
import AboutFaq from "./AboutFaq";
import HifluxVideos from "@/app/applications/HifluxVideos";
import { GREY_BG } from "@/app/Landing/ui";
import CertificationsStrip from "@/app/products/components/sections/CertificationsStrip";
import { AboutHero, ClientsNetwork, Exhibitions, Factory, Manufacturer, Research, RoleInUk, Timeline, TwoCompanies, UkProof } from "./AboutSections";

export async function generateMetadata(): Promise<Metadata> {
  const title = "About Hiflux UK | UK High-Pressure Flow Control Distributor";
  const description =
    "Hiflux UK is the UK distributor of Hiflux high-pressure valves, fittings, tubing and pressure-control equipment, with UK technical support.";
  const url = "https://www.hiflux.uk.com/about";
  const images = ["https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/logo.png"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Hiflux UK", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function AboutPage() {
  return (
    <Box component="main">
      <AboutHero />
      <TwoCompanies />
      <UkProof />
      <RoleInUk />
      <Manufacturer />
      <HifluxVideos bg={GREY_BG} />
      <Timeline />
      <Factory />
      <Research />
      <CertificationsStrip
        ids={["ks-kgs-23-0003", "iso-9001", "iso-14001", "iso-45001", "ped-needle-valve-dn32"]}
        sub="Quality, environmental and safety systems, plus product approvals for hydrogen and pressure equipment. Certificates are sent on request with your order."
      />
      <ClientsNetwork />
      <Exhibitions />
      <ProductIndexSection />
      <AboutFaq />
    </Box>
  );
}
