"use client";

import { useEffect, useRef, useState } from "react";
import { useApiSeries, type SeriesRef } from "./useApiSeries";
import { Box, IconButton, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { BLUE, CONTENT_MAX, GREY_BG, LINE, SectionTitle, sectionFont } from "../Common/ui";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// Outlined white button for use on the blue panel.
const ghostButtonSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  px: 2.5,
  py: 1.1,
  border: "1.5px solid rgba(255,255,255,0.85)",
  borderRadius: "3px",
  color: "#fff",
  fontWeight: 600,
  fontSize: "0.98rem",
  textDecoration: "none",
  transition: "background-color 0.2s ease",
  "&:hover": { bgcolor: "rgba(255,255,255,0.12)" },
  justifyContent: "center",
  width: 260,
  maxWidth: "100%",
} as const;

// Featured series strip (Schwer's product carousel): product image, name and
// series code, scrolled with arrows or swiped. Names and images are read live
// from the product API (the backend is the source of truth); this list only
// picks which series to feature, in order.
// High-pressure ranges only (60,000–150,000 psi). Lower-pressure series sit
// in "More from the HIFLUX range" so nothing repeats on the page.
const FEATURED: SeriesRef[] = [
  { category: "high-pressure-fittings", id: "fit-ultra-150k" },
  { category: "high-pressure-fittings", id: "acc-ultra-150k" },
  { category: "high-pressure-valves", id: "ndl-ultra-100k" },
  { category: "high-pressure-valves", id: "chk-ultra-100k" },
  { category: "high-pressure-tubing", id: "nip-ultra-100k" },
  { category: "high-pressure-valves", id: "spc-ctrl-75k" },
  { category: "high-pressure-valves", id: "aov-nc-60k" },
  { category: "high-pressure-valves", id: "saf-rel-factory-60k" },
  { category: "high-pressure-fittings", id: "mfb-high-60k" },
  { category: "high-pressure-fittings", id: "cap-high-60k" },
  { category: "union-adapters", id: "unn-ff-60k" },
  { category: "union-adapters", id: "adp-mm-60k" },
];
export default function FeaturedProducts() {
  const { series: apiSeries, loading } = useApiSeries(FEATURED);
  const series = apiSeries.map((s) => ({ name: s.name, code: s.id, href: s.href, image: s.image }));
  const rowRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  // Page-by-page, wrapping at the end.
  const scroll = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const step = el.clientWidth;
    let next = el.scrollLeft + dir * step;
    if (next > max + 5) next = 0;
    else if (next < -5) next = max;
    el.scrollTo({ left: Math.min(Math.max(next, 0), max), behavior: "smooth" });
  };
  // Slide on its own every 4 s; pause on hover/focus and for reduced motion.
  useEffect(() => {
    if (paused || series.length === 0) return;
    // Phones auto-slide too; touching the carousel stops it, so a card never moves while being read.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => scroll(1), 4000);
    return () => clearInterval(id);
    // Restart the timer only when pausing/resuming or once the products load.
    // (scroll only reads rowRef, so it never goes stale.)
  }, [paused, series.length]);

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", pt: { xs: 7, md: 10 } }}>
      <SectionTitle>Featured series</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
        {/* Blue panel + film (Schwer's "new products" banner) */}
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" } }}>
          <Box sx={{ bgcolor: BLUE, color: "#fff", px: { xs: 3, md: 5 }, py: { xs: 4, md: 6 }, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.1, color: "inherit" }}>
              Precision-machined in 316 stainless
            </Typography>
            <Typography sx={{ mt: 1.5, fontWeight: 600, fontSize: "1.05rem", lineHeight: 1.45, color: "rgba(255,255,255,0.92)" }}>
              Needle, check and ball valves, cone and thread fittings and tubing from 10,000 to 150,000 psi
            </Typography>
            <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 1.5, alignItems: "center" }}>
              <Box component={Link} href="/shop" sx={{ ...ghostButtonSx }}>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
                Shop standard items online
              </Box>
              <Box component={Link} href="/products" sx={{ ...ghostButtonSx }}>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
                Browse all series
              </Box>
            </Box>
          </Box>
          <Box sx={{ position: "relative", minHeight: { xs: 240, md: 400 }, bgcolor: "#0b2740", overflow: "hidden" }}>
            <Box component="video" autoPlay muted loop playsInline aria-hidden src="https://pblol2.blob.core.windows.net/hiflux/hiflux-hero.mp4" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, position: "relative" }}>
      <Box sx={{ bgcolor: GREY_BG, p: { xs: 2, md: 3.5 } }}>
      <Box
        sx={{ bgcolor: "#fff", p: { xs: 2, md: 3.5 } }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
      >
        <Box
          ref={rowRef}
          sx={{
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: { xs: "50%", sm: "33.333%", md: "25%" },
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            pb: 1,
          }}
        >
          {loading && series.length === 0
            ? Array.from({ length: 4 }).map((_, i) => (
                <Box key={i} aria-hidden sx={{ height: 270, bgcolor: "#F3F5F8", borderRadius: "3px" }} />
              ))
            : series.map((s) => (
            <Box
              key={s.code}
              component={Link}
              href={s.href}
              sx={{
                scrollSnapAlign: "start",
                px: { xs: 1, md: 1.5 },
                display: "flex",
                flexDirection: "column",
                textDecoration: "none",
                color: "text.primary",
                "&:hover img": { transform: "scale(1.04)" },
                "&:hover .name": { color: "primary.main" },
              }}
            >
              <Box sx={{ position: "relative", height: 200, borderBottom: `1px solid ${LINE}` }}>
                <Image src={s.image} alt="" loading="eager" fill sizes="(max-width: 600px) 50vw, 25vw" style={{ objectFit: "contain", padding: 16, transition: "transform 0.3s ease" }} />
              </Box>
              <Typography className="name" sx={{ mt: 1.75, fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.25, transition: "color 0.2s ease" }}>
                {s.name}
              </Typography>
              <Typography sx={{ mt: 0.5, color: "primary.main", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.04em", textTransform: "uppercase !important" }}>
                {s.code}
              </Typography>
            </Box>
              ))}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mt: 2 }}>
          <IconButton aria-label="Previous products" onClick={() => scroll(-1)} sx={{ border: `1px solid ${LINE}`, borderRadius: "3px" }}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton aria-label="Next products" onClick={() => scroll(1)} sx={{ border: `1px solid ${LINE}`, borderRadius: "3px" }}>
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Box>
      </Box>
      </Box>
    </Box>
  );
}
