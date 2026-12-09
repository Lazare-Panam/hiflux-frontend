import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import { GREY_BG, LINE, RADIUS } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/shared/SectionHeader";
import Wide from "@/app/products/components/shared/Wide";
import CertificationsGallery from "./CertificationsGallery";
import CertificationsHero from "./CertificationsHero";

const TITLE = "HIFLUX Certifications: ISO 9001, KS, PED & ATEX | Hiflux UK";
const DESCRIPTION =
  "Download HIFLUX certificates: ISO 9001, ISO 14001 and ISO 45001, KS certification for hydrogen station valves (KGS-23-0003), PED for the DN 32 needle valve and ATEX relief valve documents.";
const URL = "https://www.hiflux.uk.com/certifications";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", siteName: "Hiflux UK", title: TITLE, description: DESCRIPTION, url: URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function CertificationsPage() {
  return (
    <Box sx={{ bgcolor: "background.default" }}>
      <CertificationsHero />

      <Box component="section" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 8 } }}>
        <Wide>
          <SectionHeader
            eyebrow="Quality"
            title="Certified By The Manufacturer"
            sub="Every certificate is issued to HIFLUX Co., Ltd. Select one to see its details and open the PDF."
          />
          <CertificationsGallery />

          <Box
            sx={{
              mt: { xs: 4, md: 5 },
              p: { xs: 2.5, md: 3 },
              bgcolor: "#fff",
              border: `1px solid ${LINE}`,
              borderLeft: "4px solid",
              borderLeftColor: "primary.main",
              borderRadius: RADIUS,
            }}
          >
            <Typography component="h2" sx={{ fontWeight: 700, fontSize: "1.05rem", color: "text.primary", mb: 0.75 }}>
              Check the scope before you rely on a certificate
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "0.92rem", lineHeight: 1.7, textTransform: "none" }}>
              Each certificate covers only the products or activities written on it. The PED certificate covers the
              DN 32 needle valve, and the ATEX documents are notified-body receipts of technical files for the relief
              valve models listed. Material certificates and other documents for a specific order are available on
              request.
            </Typography>
          </Box>
        </Wide>
      </Box>
    </Box>
  );
}
