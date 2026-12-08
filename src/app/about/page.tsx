// The About page: www.hiflux.uk.com/about
//
// In Next.js, a file called page.tsx inside a folder becomes a page, and the
// folder name is the address: app/about/page.tsx -> /about.
//
// This file only does two things:
//   1. generateMetadata(): the page title and description Google and social
//      networks show (nothing visible on the page itself).
//   2. AboutPage(): the order of the sections, top to bottom.
// Each section lives in its own file in ./sections, and the text, numbers and
// photo links they show are in ./data.ts. To change wording, start in data.ts;
// to change how a section looks, open its file in ./sections.
import type { Metadata } from "next";
import { Box } from "@mui/material";
import HifluxVideos from "@/app/applications/HifluxVideos";
import { GREY_BG } from "@/app/Common/ui";
import CertificationsStrip from "@/app/products/components/sections/CertificationsStrip";
import { AboutHero } from "./sections/AboutHero";
import { TwoCompanies } from "./sections/TwoCompanies";
import { UkProof } from "./sections/UkProof";
import { RoleInUk } from "./sections/RoleInUk";
import { Manufacturer } from "./sections/Manufacturer";
import { Timeline } from "./sections/Timeline";
import { Factory } from "./sections/Factory";
import { Research } from "./sections/Research";
import { Customers } from "./sections/Customers";
import { Exhibitions } from "./sections/Exhibitions";
import ProductIndexSection from "./sections/ProductIndexSection";
import AboutFaq from "./sections/AboutFaq";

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
      {/* 1. Film, title and key figures */}
      <AboutHero />

      {/* 2. Who we are: HIFLUX makes, Hiflux UK supplies */}
      <TwoCompanies />
      <UkProof />
      <RoleInUk />

      {/* 3. The manufacturer: company, history, factory, research */}
      <Manufacturer />
      <HifluxVideos bg={GREY_BG} />
      <Timeline />
      <Factory />
      <Research />

      {/* 4. Proof: certificates, customers, shows */}
      <CertificationsStrip
        ids={["ks-kgs-23-0003", "iso-9001", "iso-14001", "iso-45001", "ped-needle-valve-dn32"]}
        sub="Quality, environmental and safety systems, plus product approvals for hydrogen and pressure equipment. Certificates are sent on request with your order."
      />
      <Customers />
      <Exhibitions />

      {/* 5. Every product, then common questions */}
      <ProductIndexSection />
      <AboutFaq />
    </Box>
  );
}
