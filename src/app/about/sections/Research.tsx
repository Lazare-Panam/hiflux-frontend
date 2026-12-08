"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { BLUE, LINE, PANEL_BLUE } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import SwipeRail from "@/app/products/components/sections/SwipeRail";
import { LAB_PHOTOS, PATENTS } from "../data";
import { EYEBROW } from "@/app/products/components/sections/PageHero";

/**
 * "R&D Centre": HIFLUX's test equipment (as cards) and its patents.
 * Data: LAB_PHOTOS and PATENTS in ../data.ts; the equipment names are LAB_KIT below.
 */

/** What each R&D photo shows (LAB_PHOTOS order) and what it checks. */
const LAB_KIT = [
  { name: "Pressure Test Bench", text: "Valves and fittings pressure tested before they ship" },
  { name: "Contour Measuring", text: "Checks cone and thread profiles against the drawing" },
  { name: "Coordinate Measuring", text: "3D measurement of machined bodies to tight tolerances" },
  { name: "Helium Leak Detector", text: "Finds leaks far too small to see under water" },
];

export function Research() {
  const patents = [...PATENTS].sort((x, y) => Number(y.year) - Number(x.year));
  const years = PATENTS.map((p) => Number(p.year));
  const stats = [
    { value: "2014", label: "R&D Centre Founded" },
    { value: String(PATENTS.length), label: "Patents Shown Below" },
    { value: `${Math.min(...years)}–${Math.max(...years)}`, label: "Years Granted" },
  ];
  return (
    <Box component="section" sx={{ bgcolor: PANEL_BLUE, py: { xs: 6, md: 10 } }}>
      <Wide>
        {/* Header and figures */}
        <Box sx={{ display: "grid", gap: { xs: 3, md: 6 }, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.25fr) minmax(0, 1fr)" }, alignItems: "end" }}>
          <SectionHeader
            eyebrow="R&D Centre"
            title="Research That Ends Up In The Product"
            sub="HIFLUX's research institute, set up in 2014, works on localising core ultra-high pressure technology and keeps improving existing products. Its patents cover valves we sell today."
          />
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", bgcolor: "#fff", borderRadius: "8px", border: `1px solid ${LINE}`, mb: { lg: 4 }, overflow: "hidden" }}>
            {stats.map((st, i) => (
              <Box key={st.label} sx={{ px: { xs: 1.5, md: 2.5 }, py: { xs: 1.75, md: 2.25 }, borderLeft: i ? `1px solid ${LINE}` : 0 }}>
                <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.25rem", md: "1.6rem" }, color: BLUE, lineHeight: 1.1, whiteSpace: "nowrap" }}>{st.value}</Typography>
                <Typography sx={{ mt: 0.5, fontSize: { xs: "0.72rem", md: "0.8rem" }, fontWeight: 600, color: "text.secondary", lineHeight: 1.3 }}>{st.label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Test and measuring equipment */}
        <SwipeRail cardWidth="72%" sx={{ mt: { xs: 1, md: 2 }, display: "grid", gap: 2, gridTemplateColumns: { sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" } }}>
          {LAB_PHOTOS.map((src, i) => (
            <Box
              key={src}
              sx={{
                bgcolor: "#fff",
                borderRadius: "8px",
                border: `1px solid ${LINE}`,
                overflow: "hidden",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                "&:hover": { transform: "translateY(-4px)", boxShadow: "0 14px 30px rgba(0,40,90,0.10)" },
              }}
            >
              <Box sx={{ position: "relative", aspectRatio: "4 / 3", m: 1.5, mb: 0, borderRadius: "6px", bgcolor: "#fff" }}>
                <Image src={src} alt={`${LAB_KIT[i]?.name ?? "Test equipment"} in the HIFLUX R&D centre`} fill sizes="(max-width: 600px) 72vw, (max-width: 1200px) 50vw, 25vw" style={{ objectFit: "contain", padding: "10px" }} />
              </Box>
              <Box sx={{ px: 2.25, pt: 1.5, pb: 2.25, borderTop: `1px solid ${LINE}`, mt: 1.5 }}>
                <Typography sx={{ fontWeight: 800, fontSize: "0.98rem", color: "#0B2540" }}>{LAB_KIT[i]?.name}</Typography>
                <Typography sx={{ mt: 0.4, fontSize: "0.84rem", color: "text.secondary", lineHeight: 1.5 }}>{LAB_KIT[i]?.text}</Typography>
              </Box>
            </Box>
          ))}
        </SwipeRail>

        {/* Patents */}
        <Box sx={{ mt: { xs: 5, md: 7 }, display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
          <Typography sx={{ ...EYEBROW, color: BLUE, whiteSpace: "nowrap" }}>Selected Patents</Typography>
          <Box sx={{ flex: 1, height: "1px", bgcolor: "rgba(0,83,155,0.18)" }} />
        </Box>
        <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" } }}>
          {patents.map((p) => (
            <Box
              component="li"
              key={p.no}
              sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                p: { xs: 2.25, md: 2.75 },
                bgcolor: "#fff",
                borderRadius: "8px",
                border: `1px solid ${LINE}`,
                overflow: "hidden",
                transition: "border-color 0.2s ease, transform 0.2s ease",
                "&::before": { content: '""', position: "absolute", left: 0, top: 0, bottom: 0, width: 3, bgcolor: BLUE },
                "&:hover": { borderColor: BLUE, transform: "translateY(-3px)" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                <Box sx={{ px: 1.1, py: 0.35, borderRadius: "999px", bgcolor: "rgba(0,83,155,0.08)", color: BLUE, fontWeight: 800, fontSize: "0.8rem" }}>{p.year}</Box>
                <VerifiedOutlinedIcon sx={{ fontSize: 20, color: "rgba(0,83,155,0.45)" }} />
              </Box>
              <Typography sx={{ mt: 1.5, fontWeight: 700, fontSize: "1rem", lineHeight: 1.4, color: "#0B2540", flex: 1 }}>{p.title}</Typography>
              <Typography className="no-caps" sx={{ mt: 1.5, pt: 1.25, borderTop: `1px dashed ${LINE}`, fontSize: "0.78rem", color: "text.secondary", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
                Korean patent No. {p.no}
              </Typography>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}
