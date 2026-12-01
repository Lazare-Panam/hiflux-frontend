"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { GREY_BG, RADIUS, TitleBand, sectionFont, solidButtonSx, whiteButtonSx } from "./ui";

// Hydrogen band (Schwer's "Optimal solutions for many industries" hydrogen
// block): title band, full-width photo with a translucent blue box, button on
// grey. Claims match the certifications page. Photo credit shown as the
// CC BY licence requires.
// Aberdeen (UK) station, a different photo from the applications section.
const photo = {
  src: "https://pblol2.blob.core.windows.net/hiflux/Homepage/hydrogen-band-aberdeen.jpg",
  alt: "Hydrogen fuelling station at Kittybrewster, Aberdeen",
  credit: "Video: U.S. Department of Energy, public domain",
  creditUrl: "https://commons.wikimedia.org/wiki/File:D.C._Hydrogen_Fuel_Station_Demonstration_Facility.webm",
};

export default function HydrogenBand() {
  return (
    <Box component="section" sx={{ ...sectionFont }}>
      <TitleBand>Solutions for hydrogen</TitleBand>

      <Box sx={{ position: "relative", minHeight: { xs: 520, md: 540 }, display: "flex", alignItems: { xs: "flex-end", md: "center" } }}>
        {/* Refuelling film over the station photo (photo shows while the video loads) */}
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" style={{ objectFit: "cover" }} />
        <Box component="video" autoPlay muted loop playsInline aria-hidden src="https://pblol2.blob.core.windows.net/hiflux/Homepage/video-hydrogen-refuelling.mp4" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            ml: { xs: 2, md: "max(32px, calc((100vw - 1600px) / 2 + 32px))" },
            mr: { xs: 2, md: 0 },
            mb: { xs: 2, md: 0 },
            width: { xs: "auto", md: 420 },
            bgcolor: "rgba(0,114,188,0.88)",
            color: "#fff",
            borderRadius: RADIUS,
            px: { xs: 3, md: 4.5 },
            py: { xs: 3.5, md: 4.5 },
            textAlign: "center",
          }}
        >
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.8rem", md: "2.4rem" }, lineHeight: 1.1, color: "inherit" }}>
            Valves and fittings for hydrogen
          </Typography>
          <Typography sx={{ mt: 1.5, fontSize: "1.05rem", lineHeight: 1.55, color: "rgba(255,255,255,0.92)" }}>
            HIFLUX is a designated Hydrogen Specialist Company, with KS-certified manual valves for hydrogen refuelling
            stations to KS B ISO 19880-3.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Box component={Link} href="/applications/hydrogen-refuelling" sx={whiteButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              Hydrogen refuelling
            </Box>
          </Box>
        </Box>

      </Box>

      <Box sx={{ bgcolor: GREY_BG, py: { xs: 3, md: 4 }, textAlign: "center" }}>
        <Box component={Link} href="/products" sx={solidButtonSx}>
          <ArrowForwardIcon sx={{ fontSize: 18 }} />
          Products for hydrogen
        </Box>
      </Box>
    </Box>
  );
}
