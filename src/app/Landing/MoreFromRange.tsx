"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, CONTENT_MAX, GREY_BG, LINE, SectionTitle, sectionFont, whiteButtonSx } from "../Common/ui";
import { useApiSeries, type SeriesRef } from "./useApiSeries";

// "More from the range" (Schwer's "New products in the online shop" strip):
// a white card on a grey band that slides on its own, four series at a time,
// with dots and arrows. Only series not shown in other homepage sections, so
// nothing repeats. Names and images come live from the product API.
const PICKS: SeriesRef[] = [
  { category: "high-pressure-valves", id: "ball-med-20k" },
  { category: "union-adapters", id: "adp-mf-60k" },
  { category: "union-adapters", id: "adp-bulkhead-60k" },
  { category: "union-adapters", id: "adp-lokf-f-20k" },
  { category: "high-pressure-regulators", id: "hpr-10000" },
  { category: "high-pressure-regulators", id: "bpr-15000" },
  { category: "high-pressure-regulators", id: "abpr-10000" },
  { category: "high-pressure-regulators", id: "gpr-normal-3000" },
  { category: "lok-fittings-valves", id: "lok-tube-fittings" },
  { category: "lok-fittings-valves", id: "lok-valves" },
  { category: "lok-fittings-valves", id: "lok-tube" },
  { category: "pressure-temp-flow", id: "pressure-gauge" },
];

const INTERVAL_MS = 4000;

export default function MoreFromRange() {
  const { series, loading } = useApiSeries(PICKS);
  const rowRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(3);
  const [paused, setPaused] = useState(false);

  // Slide to page p (wraps round at either end). Also updates how many
  // pages there are, as that changes with the screen width.
  // useCallback keeps it the same function between renders, so the timer
  // below doesn't need restarting just because the component re-rendered.
  const goTo = useCallback((p: number) => {
    const el = rowRef.current;
    if (!el) return;
    const n = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(n); // React skips the re-render when n hasn't changed
    el.scrollTo({ left: ((p + n) % n) * el.clientWidth, behavior: "smooth" });
  }, []);

  // Slide on its own; pause while hovered or focused, and for reduced motion.
  useEffect(() => {
    if (paused || series.length === 0) return;
    // Phones auto-slide too; touching the carousel stops it, so a card never moves while being read.
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goTo(page + 1), INTERVAL_MS);
    return () => clearInterval(id);
    // Restart the timer when pausing/resuming, once the products load, and
    // after each slide (so the next one is a full interval later).
  }, [paused, series.length, page, goTo]);

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", py: { xs: 7, md: 10 } }}>
      <SectionTitle>More from the HIFLUX range</SectionTitle>

      {/* Film + blue panel, mirrored from "Featured series" (film left, panel right) */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" } }}>
        <Box sx={{ position: "relative", minHeight: { xs: 240, md: 400 }, bgcolor: "#0b2740", overflow: "hidden", order: { xs: 2, md: 1 } }}>
          <Box component="video" autoPlay muted loop playsInline aria-hidden src="https://pblol2.blob.core.windows.net/hiflux/Homepage/video-cnc-lathe.mp4" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </Box>
        <Box sx={{ order: { xs: 1, md: 2 }, bgcolor: BLUE, color: "#fff", px: { xs: 3, md: 5 }, py: { xs: 4, md: 6 }, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.1, color: "inherit" }}>
            Made by HIFLUX in Korea
          </Typography>
          <Typography sx={{ mt: 1.5, fontWeight: 600, fontSize: "1.05rem", lineHeight: 1.45, color: "rgba(255,255,255,0.92)" }}>
            Genuine parts from HIFLUX Co., Ltd of Daejeon, South Korea, supplied in the UK and EU by its authorised distributor
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Box component={Link} href="/about" sx={whiteButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              About Hiflux UK
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
        <Box sx={{ bgcolor: GREY_BG, p: { xs: 2, md: 3.5 } }}>
          <Box
            sx={{ bgcolor: "#fff", px: { xs: 2, md: 4 }, py: { xs: 2.5, md: 4 } }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
          >
            <Box
              ref={rowRef}
              onScroll={() => {
                const el = rowRef.current;
                if (el) setPage(Math.round(el.scrollLeft / el.clientWidth));
              }}
              sx={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: { xs: "50%", sm: "33.333%", md: "25%" },
                overflowX: "auto",
                scrollSnapType: "x mandatory",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              {loading && series.length === 0
                ? Array.from({ length: 4 }).map((_, i) => <Box key={i} aria-hidden sx={{ height: 240, m: 1, bgcolor: GREY_BG }} />)
                : series.map((s) => (
                    <Box
                      key={s.id}
                      component={Link}
                      href={s.href}
                      sx={{
                        scrollSnapAlign: "start",
                        px: { xs: 1, md: 2 },
                        display: "flex",
                        flexDirection: "column",
                        textDecoration: "none",
                        color: "text.primary",
                        "&:hover .name": { color: "primary.main" },
                        "&:hover img": { transform: "scale(1.05)" },
                      }}
                    >
                      <Box sx={{ position: "relative", height: { xs: 140, md: 190 } }}>
                        <Image src={s.image} alt={`HIFLUX ${s.name}`} loading="eager" fill sizes="(max-width: 600px) 50vw, 25vw" style={{ objectFit: "contain", transition: "transform 0.3s ease" }} />
                      </Box>
                      <Typography className="name" sx={{ mt: 2, fontWeight: 700, fontSize: { xs: "0.98rem", md: "1.08rem" }, lineHeight: 1.25, transition: "color 0.2s ease" }}>
                        {s.name}
                      </Typography>
                      <Typography sx={{ mt: 0.5, color: "primary.main", fontWeight: 600, fontSize: "0.82rem", letterSpacing: "0.04em", textTransform: "uppercase !important" }}>
                        {s.id}
                      </Typography>
                    </Box>
                  ))}
            </Box>
          </Box>

          {/* Dots + arrows */}
          <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", mt: 2.5, minHeight: 40 }}>
            <Box sx={{ display: "flex", gap: 1 }}>
              {Array.from({ length: pages }).map((_, i) => (
                <Box
                  key={i}
                  component="button"
                  type="button"
                  aria-label={`Show slide ${i + 1}`}
                  onClick={() => goTo(i)}
                  sx={{
                    width: 12,
                    height: 12,
                    p: 0,
                    borderRadius: "50%",
                    cursor: "pointer",
                    border: "2px solid",
                    borderColor: i === page ? "primary.main" : "rgba(15,40,70,0.25)",
                    bgcolor: i === page ? "primary.main" : "#fff",
                  }}
                />
              ))}
            </Box>
            <Box sx={{ position: { md: "absolute" }, right: 0, display: "flex", gap: 0.5, ml: { xs: 2, md: 0 } }}>
              <IconButton aria-label="Previous slide" onClick={() => goTo(page - 1)} size="small" sx={{ border: `1px solid ${LINE}`, borderRadius: "3px", bgcolor: "#fff" }}>
                <ChevronLeftIcon />
              </IconButton>
              <IconButton aria-label="Next slide" onClick={() => goTo(page + 1)} size="small" sx={{ border: `1px solid ${LINE}`, borderRadius: "3px", bgcolor: "#fff" }}>
                <ChevronRightIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
