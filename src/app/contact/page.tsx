import type { Metadata } from "next";
import { Box } from "@mui/material";
import { GREY_BG } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/shared/SectionHeader";
import Wide from "@/app/products/components/shared/Wide";
import ContactForm from "./ContactForm";
import ContactHero from "./ContactHero";
import ContactPanel from "./ContactPanel";
import ResourceTiles from "./ResourceTiles";
import JsonLd from "@/app/seo/JsonLd";
import { contactPageLd } from "@/app/seo/schema";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Contact Hiflux UK | High-Pressure Valve Quotes & Help";
  const description =
    "Send your enquiry for HIFLUX high-pressure valves, fittings, tubing and regulators. We reply with part numbers, documentation and a price. Call +44 7369 243459.";
  const url = "https://www.hiflux.uk.com/contact";
  const images = [
    "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/logo.png",
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Hiflux UK", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ part?: string | string[]; spec?: string | string[] }> }) {
  const { part, spec } = await searchParams;
  return (
    <Box sx={{ bgcolor: "background.default" }}>
      {/* ContactPage structured data — page-type signal for search engines.
          mainEntity references the shared Organization node (@id) from layout. */}
      <JsonLd
        data={contactPageLd({
          name: "Contact Hiflux UK",
          url: "https://www.hiflux.uk.com/contact",
        })}
      />

      <ContactHero />

      {/* Enquiry: the form on the left, contact details and what to include on the right */}
      <Box component="section" aria-labelledby="enquiry-heading" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 8 } }}>
        <Wide>
          <SectionHeader
            id="enquiry-heading"
            eyebrow="Enquiry"
            title="Send Your Enquiry"
            sub="Tell us what you need and we'll come back with HIFLUX part numbers, documentation and a price, usually within one working day."
          />
          <Box sx={{ display: "grid", gap: { xs: 3, md: 4 }, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1fr) 420px" }, alignItems: "stretch" }}>
            <ContactForm initialPart={typeof part === "string" ? part : undefined} initialMessage={typeof spec === "string" ? spec : undefined} />
            <ContactPanel />
          </Box>
        </Wide>
      </Box>

      {/* Next steps: guides and the catalogue */}
      <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 6, md: 8 } }}>
        <Wide>
          <SectionHeader
            eyebrow="Resources"
            title="Before You Enquire"
            sub="Most questions are answered in the catalogue and our guides."
          />
          <ResourceTiles />
        </Wide>
      </Box>
    </Box>
  );
}
