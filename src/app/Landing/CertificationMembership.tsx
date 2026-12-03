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

// "Certified, documented, traceable": blue certification panel | two light
// panels for the HEA membership and the catalogue. (The HEA certificate image
// now sits on the homepage memberships cards.) Claims match /certifications:
// PED covers only the DN32 needle valve and the ATEX documents are technical
// file receipts, so neither is claimed for the whole range.
// Rendered from the original PDF at high resolution (sharp at any size).
// HIFLUX hydrogen refuelling needle valve with its KGS / KS certification mark.
const KS_PHOTO = "https://pblol2.blob.core.windows.net/hiflux/Needle-valve/needle-valve-h2-refuelling-ks.jpg";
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
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        }}
      >
        {/* Certification */}
        <Box sx={{ bgcolor: BLUE, color: "#fff", borderRadius: { xs: `${RADIUS} ${RADIUS} 0 0`, md: `${RADIUS} 0 0 ${RADIUS}` }, px: { xs: 3, md: 4.5 }, py: { xs: 4, md: 5 }, display: "flex", alignItems: "center", gap: { xs: 3, md: 4 } }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography component="h3" sx={{ ...panelTitleSx, fontSize: { xs: "1.6rem", md: "1.9rem" } }}>
            ISO certified manufacturer
          </Typography>
          <Typography sx={{ ...panelTextSx, color: "rgba(255,255,255,0.92)" }}>
            HIFLUX Co., Ltd is certified to KS Q ISO 9001:2015, KS I ISO 14001:2015 and ISO 45001:2018.
          </Typography>
          <Typography sx={{ ...panelTextSx, color: "rgba(255,255,255,0.92)" }}>
            In October 2023 the Korea Gas Safety Corporation (KGS) awarded KS certification for manual valves for hydrogen
            refuelling stations, to <Box component="span" sx={{ whiteSpace: "nowrap" }}>KS B ISO 19880-3</Box>.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Box component={Link} href="/certifications" sx={whiteButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              Download certificates
            </Box>
          </Box>
          </Box>
          {/* KS-certified hydrogen needle valve (HIFLUX photo) */}
          <Box sx={{ display: { xs: "none", sm: "block" }, position: "relative", flexShrink: 0, width: { sm: 190, lg: 250 }, aspectRatio: "1 / 1", bgcolor: "#fff", borderRadius: "10px", boxShadow: "0 18px 40px rgba(0,30,70,0.3)", overflow: "hidden" }}>
            <Image src={KS_PHOTO} alt="HIFLUX hydrogen refuelling needle valve with the KGS KS certification mark, KGS-23-0003" fill sizes="250px" quality={90} style={{ objectFit: "contain", padding: 6 }} />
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
          <Box component="video" autoPlay muted loop playsInline aria-hidden src="https://pblol2.blob.core.windows.net/hiflux/Homepage/video-hiflux-inspection.mp4" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </Box>
      </Box>
    </Box>
  );
}
