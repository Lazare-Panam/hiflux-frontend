"use client";

import { Box, Typography } from "@mui/material";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { BLUE, CONTENT_MAX, GREY_BG, RADIUS, SectionTitle, sectionFont, whiteButtonSx } from "../Common/ui";

// "Technical service at Hiflux UK" (Schwer's three-panel technical service
// row): product film | blue specialists panel | two grey link panels.
// Copy is taken from existing site text (about page, quotes, certification).
const POINTS = ["Choosing the right series and pressure class", "Material certificates traceable to the batch", "Quotes for projects and larger quantities"];

export default function TechnicalService() {
  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", py: { xs: 7, md: 10 } }}>
      <SectionTitle>Technical service at Hiflux UK</SectionTitle>

      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
        }}
      >
        {/* Product film */}
        <Box sx={{ position: "relative", minHeight: { xs: 220, md: 420 }, bgcolor: "#03080e", borderRadius: { xs: `${RADIUS} ${RADIUS} 0 0`, md: `${RADIUS} 0 0 ${RADIUS}` }, overflow: "hidden" }}>
          <Box
            component="video"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            src="https://pblol2.blob.core.windows.net/hiflux/Homepage/video-hiflux-cnc-milling.mp4"
            sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>

        {/* Specialists */}
        <Box sx={{ bgcolor: BLUE, color: "#fff", px: { xs: 3, md: 4.5 }, py: { xs: 4, md: 5 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.6rem", md: "2rem" }, lineHeight: 1.15, color: "inherit" }}>
            Our high-pressure specialists
          </Typography>
          <Typography sx={{ fontWeight: 600, fontSize: "1.05rem", mt: 0.5, color: "rgba(255,255,255,0.9)" }}>for your application</Typography>
          <Typography sx={{ mt: 2, fontSize: "1rem", lineHeight: 1.6, color: "rgba(255,255,255,0.92)" }}>
            Technical and documentation support for UK and EU projects, from choosing a series to the paperwork.
          </Typography>
          <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: 2 }}>
            {POINTS.map((p) => (
              <Box component="li" key={p} sx={{ display: "flex", alignItems: "flex-start", gap: 1, py: 0.5, fontWeight: 600, fontSize: "1rem" }}>
                <CheckIcon sx={{ fontSize: 18, mt: 0.25 }} />
                {p}
              </Box>
            ))}
          </Box>
        </Box>

        {/* Two link panels */}
        <Box sx={{ display: "grid", gridTemplateRows: "1fr 1fr" }}>
          <Box sx={{ bgcolor: "#D9DEE5", px: { xs: 3, md: 4 }, py: { xs: 3.5, md: 4 }, display: "flex", flexDirection: "column", justifyContent: "center", borderRadius: { md: `0 ${RADIUS} 0 0` } }}>
            <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.45rem", lineHeight: 1.2 }}>
              Technical support
            </Typography>
            <Typography sx={{ mt: 1, color: "text.secondary", fontSize: "1rem", lineHeight: 1.55 }}>
              Send your pressure rating, connection type and material requirement and we usually reply within one working day.
            </Typography>
            <Box sx={{ mt: 2.5 }}>
              <Box component={Link} href="/contact" sx={whiteButtonSx}>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
                Contact our team
              </Box>
            </Box>
          </Box>
          <Box sx={{ bgcolor: GREY_BG, px: { xs: 3, md: 4 }, py: { xs: 3.5, md: 4 }, display: "flex", flexDirection: "column", justifyContent: "center", borderRadius: { xs: `0 0 ${RADIUS} ${RADIUS}`, md: `0 0 ${RADIUS} 0` } }}>
            <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.45rem", lineHeight: 1.2 }}>
              Cone and thread guide
            </Typography>
            <Typography sx={{ mt: 1, color: "text.secondary", fontSize: "1rem", lineHeight: 1.55 }}>
              How high-pressure cone and thread connections work, and how to choose the right fitting.
            </Typography>
            <Box sx={{ mt: 2.5 }}>
              <Box component={Link} href="/news/high-pressure-cone-and-thread-fittings-guide" sx={whiteButtonSx}>
                <MenuBookOutlinedIcon sx={{ fontSize: 18 }} />
                Read the guide
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
