"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import DescriptionIcon from "@mui/icons-material/Description";
import VerifiedIcon from "@mui/icons-material/Verified";
import { BLUE, CONTENT_MAX, GREY_BG, RADIUS, SectionTitle, sectionFont, whiteButtonSx } from "./ui";

// "Certified, documented, traceable" (Schwer's three-panel technical service
// row): HEA certificate image | blue certification panel | two light panels
// for the HEA membership and the catalogue. Claims match /certifications:
// PED covers only the DN32 needle valve and the ATEX documents are technical
// file receipts, so neither is claimed for the whole range.
// Rendered from the original PDF at high resolution (sharp at any size).
const HEA_CERT = "https://pblol2.blob.core.windows.net/hiflux/Homepage/hea-certificate.webp";
const HEA_PDF = "https://pblol2.blob.core.windows.net/hiflux/catalogs/Hiflux_HEA.pdf";
const CATALOG_PDF = "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";

const panelTitleSx = { fontWeight: 700, fontSize: { xs: "1.35rem", md: "1.5rem" }, lineHeight: 1.2, color: "inherit" } as const;
const panelTextSx = { mt: 1, fontSize: "1rem", lineHeight: 1.55 } as const;

export default function CertificationMembership() {
  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", py: { xs: 7, md: 10 } }}>
      <SectionTitle>Certified, documented, traceable</SectionTitle>

      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
        }}
      >
        {/* HEA certificate */}
        <Box
          component="a"
          href={HEA_PDF}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the HEA membership certificate"
          sx={{
            position: "relative",
            minHeight: { xs: 320, md: "auto" },
            // Matches the light-blue backdrop baked into the certificate image,
            // so the framed certificate sits seamlessly in the panel.
            background: "linear-gradient(180deg, #EEF6FB 0%, #E6F0F8 100%)",
            borderRadius: { xs: `${RADIUS} ${RADIUS} 0 0`, md: `${RADIUS} 0 0 ${RADIUS}` },
            overflow: "hidden",

            "&:hover .open": { bgcolor: BLUE, color: "#fff" },
          }}
        >
          {/* Certificate in a drawn frame */}
          <Box sx={{ position: "absolute", left: "7%", right: "7%", top: "50%", transform: "translateY(-46%)", aspectRatio: "16 / 9", bgcolor: "#fff", border: "8px solid #1f2328", borderRadius: "4px", boxShadow: "0 18px 40px rgba(15,40,70,0.28), 0 2px 6px rgba(15,40,70,0.2)" }}>
            <Image src={HEA_CERT} alt="Hiflux UK Hydrogen Energy Association membership certificate 2026–2027" fill sizes="(max-width: 900px) 90vw, 30vw" quality={90} style={{ objectFit: "contain" }} />
          </Box>
          {/* Membership badge */}
          <Box sx={{ position: "absolute", top: 16, left: 16, display: "flex", alignItems: "center", gap: 1, bgcolor: "#fff", borderRadius: RADIUS, pl: 0.75, pr: 1.5, py: 0.6, boxShadow: "0 4px 14px rgba(15,40,70,0.12)" }}>
            <Image src="https://pblol2.blob.core.windows.net/hiflux/logos/hea-logo.png" alt="" width={26} height={26} style={{ objectFit: "contain" }} />
            <Typography sx={{ fontWeight: 700, fontSize: "0.85rem", color: "text.primary", lineHeight: 1.2 }}>HEA Member 2026–27</Typography>
          </Box>
          {/* Open hint */}
          <Box className="open" sx={{ position: "absolute", bottom: 16, right: 16, display: "flex", alignItems: "center", gap: 0.75, bgcolor: "rgba(255,255,255,0.92)", color: "text.primary", borderRadius: RADIUS, px: 1.5, py: 0.6, fontSize: "0.85rem", fontWeight: 600, transition: "background-color 0.2s ease, color 0.2s ease" }}>
            <OpenInNewIcon sx={{ fontSize: 15 }} />
            View certificate
          </Box>
        </Box>

        {/* Certification */}
        <Box sx={{ bgcolor: BLUE, color: "#fff", px: { xs: 3, md: 4.5 }, py: { xs: 4, md: 5 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Typography component="h3" sx={{ ...panelTitleSx, fontSize: { xs: "1.6rem", md: "1.9rem" } }}>
            ISO certified manufacturer
          </Typography>
          <Typography sx={{ ...panelTextSx, color: "rgba(255,255,255,0.92)" }}>
            HIFLUX Co., Ltd is certified to KS Q ISO 9001:2015, KS I ISO 14001:2015 and ISO 45001:2018.
          </Typography>
          <Typography sx={{ ...panelTextSx, color: "rgba(255,255,255,0.92)" }}>
            In October 2023 the Korea Gas Safety Corporation (KGS) awarded KS certification for manual valves for hydrogen
            refuelling stations, to KS B ISO 19880-3.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Box component={Link} href="/certifications" sx={whiteButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              Download certificates
            </Box>
          </Box>
        </Box>

        {/* Membership + catalogue */}
        <Box sx={{ display: "grid", gridTemplateRows: "1fr 1fr" }}>
          <Box sx={{ bgcolor: GREY_BG, px: { xs: 3, md: 4 }, py: { xs: 3.5, md: 4 }, display: "flex", flexDirection: "column", justifyContent: "center", borderRadius: { md: `0 ${RADIUS} 0 0` } }}>
            <Typography component="h3" sx={panelTitleSx}>
              Hydrogen Energy Association member
            </Typography>
            <Typography sx={{ ...panelTextSx, color: "text.secondary" }}>
              Member 2026–27, connected to the standards shaping UK hydrogen production, storage, distribution and refuelling.
            </Typography>
            <Box sx={{ mt: 2.5 }}>
              <Box component="a" href={HEA_PDF} target="_blank" rel="noopener noreferrer" sx={whiteButtonSx}>
                <OpenInNewIcon sx={{ fontSize: 16 }} />
                View our HEA membership
              </Box>
            </Box>
          </Box>
          <Box sx={{ bgcolor: "#E4EAF1", px: { xs: 3, md: 4 }, py: { xs: 3.5, md: 4 }, display: "flex", flexDirection: "column", justifyContent: "center", borderRadius: { xs: `0 0 ${RADIUS} ${RADIUS}`, md: `0 0 ${RADIUS} 0` } }}>
            <Typography component="h3" sx={panelTitleSx}>
              Product catalogue
            </Typography>
            <Typography sx={{ ...panelTextSx, color: "text.secondary" }}>
              Specifications, pressure ratings and part numbers for the full HIFLUX range.
            </Typography>
            <Box sx={{ mt: 2.5 }}>
              <Box component="a" href={CATALOG_PDF} target="_blank" rel="noopener noreferrer" sx={whiteButtonSx}>
                <FileDownloadOutlinedIcon sx={{ fontSize: 18 }} />
                Download E-catalogue (PDF)
              </Box>
            </Box>
          </Box>
        </Box>
            </Box>

      {/* Second row (Schwer's "product videos" row): grey text panel | film */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, mt: { xs: 3, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
        <Box sx={{ bgcolor: "#C9D2DC", px: { xs: 3, md: 6 }, py: { xs: 4, md: 5 }, display: "flex", alignItems: "center", gap: { xs: 3, md: 5 }, flexWrap: { xs: "wrap", sm: "nowrap" } }}>
          <Box sx={{ flex: 1 }}>
            <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.6rem", md: "2.1rem" }, lineHeight: 1.1 }}>
              Traceable to the batch
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: 600, fontSize: "1.05rem", color: "text.primary" }}>
              Manufacturer material certificates
            </Typography>
            <Typography sx={{ mt: 0.75, fontSize: "1rem", color: "text.secondary" }}>
              Available on request with your order
            </Typography>
            <Box sx={{ mt: 2.5 }}>
              <Box component={Link} href="/contact" sx={whiteButtonSx}>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
                Request certificates
              </Box>
            </Box>
          </Box>
          <Box aria-hidden sx={{ width: 116, height: 116, flexShrink: 0, bgcolor: "#fff", borderRadius: RADIUS, position: "relative", display: { xs: "none", sm: "block" } }}>
            <DescriptionIcon sx={{ position: "absolute", left: 18, top: 22, fontSize: 70, color: BLUE }} />
            <VerifiedIcon sx={{ position: "absolute", right: 14, top: 12, fontSize: 38, color: "#9AA4B0" }} />
          </Box>
        </Box>
        <Box sx={{ position: "relative", minHeight: { xs: 240, md: 300 }, bgcolor: "#1d2a36", overflow: "hidden" }}>
          <Box component="video" autoPlay muted loop playsInline aria-hidden src="https://pblol2.blob.core.windows.net/hiflux/Homepage/video-engineers.mp4" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </Box>
      </Box>
    </Box>
  );
}
