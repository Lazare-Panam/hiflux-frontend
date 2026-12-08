"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, GREY_BG, RADIUS, TitleBand, sectionFont, solidButtonSx, whiteButtonSx } from "../Common/ui";

// Hydrogen band (Schwer's "Optimal solutions for many industries" hydrogen
// block): title band, full-width photo with a translucent blue box, button on
// grey. Claims match the certifications page. Photo credit shown as the
// CC BY licence requires.
// Aberdeen (UK) station, a different photo from the applications section.
const photo = {
  src: "https://pblol2.blob.core.windows.net/hiflux/Homepage/hydrogen-band-aberdeen.jpg",
  alt: "Hydrogen fuelling station at Kittybrewster, Aberdeen",
  credit: "Photo: Bill Harrison, CC BY-SA 2.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:Kittybrewster_hydrogen_fuelling_station_-_geograph.org.uk_-_5859415.jpg",
};

export default function HydrogenBand() {
  return (
    <Box component="section" sx={{ ...sectionFont }}>
      <TitleBand>Solutions for hydrogen</TitleBand>

      {/* Desktop: photo fills the band with a translucent box over it.
          Phones: a short photo, then a solid blue panel below it (no overlap). */}
      <Box sx={{ position: "relative", minHeight: { md: 540 }, display: { xs: "block", md: "flex" }, alignItems: "center" }}>
        {/* Hydrogen station photo (Aberdeen) */}
        <Box sx={{ position: { xs: "relative", md: "absolute" }, inset: { md: 0 }, height: { xs: 240, sm: 320, md: "auto" } }}>
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 70%" }} />
        </Box>

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            ml: { xs: 0, md: "max(32px, calc((100vw - 1600px) / 2 + 32px))" },
            width: { xs: "auto", md: 420 },
            bgcolor: { xs: BLUE, md: "rgba(0,114,188,0.88)" },
            color: "#fff",
            borderRadius: { xs: 0, md: RADIUS },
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
          <Box sx={{ mt: 3, display: "flex", flexDirection: { xs: "column", sm: "row", md: "column" }, alignItems: "center", justifyContent: "center", gap: 1.5 }}>
            <Box component={Link} href="/applications#hydrogen-refuelling" sx={whiteButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              Hydrogen refuelling
            </Box>
            {/* Phones: second button here instead of a separate grey strip */}
            <Box component={Link} href="/products" sx={{ display: { xs: "inline-flex", md: "none" }, alignItems: "center", gap: 0.75, px: 2.5, py: 1.1, borderRadius: RADIUS, border: "1.5px solid rgba(255,255,255,0.85)", color: "#fff", fontWeight: 600, fontSize: "0.98rem", textDecoration: "none" }}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              Products for hydrogen
            </Box>
          </Box>
        </Box>

      </Box>

      <Box sx={{ display: { xs: "none", md: "block" }, bgcolor: GREY_BG, py: 4, textAlign: "center" }}>
        <Box component={Link} href="/products" sx={solidButtonSx}>
          <ArrowForwardIcon sx={{ fontSize: 18 }} />
          Products for hydrogen
        </Box>
      </Box>
    </Box>
  );
}
