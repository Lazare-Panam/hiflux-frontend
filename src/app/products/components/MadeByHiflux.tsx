"use client";


import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, CONTENT_MAX, RADIUS, SectionTitle, whiteButtonSx } from "@/app/Landing/ui";

// "Made by HIFLUX in Korea": factory film (cut from HIFLUX's own English
// introduction video, subtitles cropped off) beside two HIFLUX photos of the
// parts in use and on show. None of this media is used on the homepage.
const VIDEO = "https://pblol2.blob.core.windows.net/hiflux/Homepage/video-hiflux-factory.mp4";
const B = "https://pblol2.blob.core.windows.net/hiflux/hiflux-net";
const PHOTOS = [
  { src: `${B}/feature/test-rig-valves.jpg`, alt: "HIFLUX valves and tubing on a high-pressure rig", label: "In Use On A High-Pressure Rig" },
  { src: `${B}/feature/expo-product-table.jpg`, alt: "HIFLUX regulators and valves on show at an exhibition", label: "Regulators And Valves On Show" },
];

export default function MadeByHiflux() {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 9 } }}>
      <SectionTitle sub="Every Part In The Range Is Made By HIFLUX Co., Ltd In Daejeon, South Korea.">Made By HIFLUX In Korea</SectionTitle>

      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gap: { xs: 1.5, md: 2.5 },
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gridTemplateRows: { md: "1fr 1fr" },
        }}
      >
        {/* Factory film with a blue caption panel */}
        <Box sx={{ gridRow: { md: "span 2" }, position: "relative", display: "flex", flexDirection: "column", minHeight: { md: 500 }, borderRadius: RADIUS, overflow: "hidden", bgcolor: "#dfe6ee" }}>
          <Box sx={{ position: { xs: "relative", md: "absolute" }, inset: { md: 0 }, height: { xs: 220, md: "auto" } }}>
            <Box component="video" autoPlay muted loop playsInline aria-hidden src={VIDEO} sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          </Box>
          <Box
            sx={{
              position: { xs: "static", md: "absolute" },
              left: { md: 24 },
              bottom: { md: 24 },
              maxWidth: { md: 400 },
              bgcolor: { xs: BLUE, md: "rgba(0,114,188,0.9)" },
              color: "#fff",
              borderRadius: { xs: 0, md: RADIUS },
              px: { xs: 2.5, md: 3.5 },
              py: { xs: 2.25, md: 3 },
            }}
          >
            <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.3rem", md: "1.6rem" }, lineHeight: 1.2, color: "inherit" }}>
              From The Machine Shop In Daejeon
            </Typography>
            <Typography sx={{ mt: 1, fontSize: { xs: "0.92rem", md: "1rem" }, lineHeight: 1.55, color: "rgba(255,255,255,0.92)" }}>
              Genuine HIFLUX Valves, Fittings And Tubing, Supplied In The UK And EU By Hiflux UK.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Box component={Link} href="/about" sx={whiteButtonSx}>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
                About Hiflux UK
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Two HIFLUX photos */}
        {PHOTOS.map((p) => (
          <Box key={p.src} component="figure" sx={{ m: 0, position: "relative", minHeight: { xs: 200, md: 0 }, borderRadius: RADIUS, overflow: "hidden", "& img": { transition: "transform 0.5s ease" }, "&:hover img": { transform: "scale(1.04)" } }}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
            <Box component="figcaption" sx={{ position: "absolute", left: 0, bottom: 0, bgcolor: "#fff", color: BLUE, fontWeight: 700, fontSize: "0.92rem", px: 1.75, py: 0.9, borderTopRightRadius: RADIUS }}>
              {p.label}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
