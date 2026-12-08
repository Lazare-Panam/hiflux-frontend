"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { CATEGORIES } from "../products/data/categories";
import { CATALOGUE_SHOTS } from "../products/data/catalogueShots";
import { BLUE, BLUE_DARK, CONTENT_MAX, GREY_BG, RADIUS, SectionTitle, StudioGroup, sectionFont, toneAt3, whiteButtonSx } from "../Common/ui";

// "Our high-pressure products" as a pressure rail: tall cards in a sideways
// scroll, each led by the category's maximum pressure in big figures (what
// HIFLUX is known for), one hero part on a studio backdrop, then the name.
// Deliberately different from the products page mosaic. Slides on its own.
const psiOf = (fact?: string) => (fact ?? "").match(/[\d,]+/)?.[0] ?? "";

// Whole cards only (no half card at the edge): 1 / 2 / 3 / 4 per view.
const CARD_W = { xs: "100%", sm: "calc((100% - 16px) / 2)", md: "calc((100% - 40px) / 3)", lg: "calc((100% - 60px) / 4)" };

export default function CategoryGrid() {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  // One full view (4 cards on desktop) per step; wraps round at either end.
  const scroll = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const step = el.clientWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const max = el.scrollWidth - el.clientWidth;
    if (dir > 0 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Slides on its own every few seconds; pauses while hovered or focused,
  // and stays still for visitors who prefer reduced motion.
  useEffect(() => {
    // Phones auto-slide too; touching the carousel stops it, so a card never moves while being read.
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => scroll(1), 3000);
    return () => window.clearInterval(t);
  }, [paused]);
  const arrowSx = {
    width: 46,
    height: 46,
    borderRadius: "50%",
    border: `1.5px solid ${BLUE}`,
    bgcolor: "#fff",
    color: BLUE,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": { bgcolor: BLUE, color: "#fff" },
  } as const;

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff" }}>
      <SectionTitle sub="Seven categories, from 150,000 psi cone and thread to LOK fittings, gauges and thermocouples. 316 stainless steel as standard, with Hastelloy, Inconel 600/625/825, Nickel 200 and Titanium where the service requires them.">
        Our high-pressure products
      </SectionTitle>

      <Box sx={{ bgcolor: GREY_BG, py: { xs: 5, md: 7 } }}>
        <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
          {/* Arrows */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.25, mb: 2.5 }}>
            <Box component="button" type="button" aria-label="Previous categories" onClick={() => scroll(-1)} sx={arrowSx}><ChevronLeftIcon /></Box>
            <Box component="button" type="button" aria-label="Next categories" onClick={() => scroll(1)} sx={arrowSx}><ChevronRightIcon /></Box>
          </Box>

          {/* Rail */}
          <Box
            ref={rail}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            sx={{
              display: "flex",
              gap: { xs: 2, md: 2.5 },
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
              pt: 1,
              pb: 3,
              mt: -1,
              mb: -3,
            }}
          >
            {CATEGORIES.map((c, i) => {
              const shot = (CATALOGUE_SHOTS[c.id] ?? [c.image])[0];
              const psi = psiOf(c.facts[1]);
              return (
                <Box
                  key={c.id}
                  component={Link}
                  href={c.href}
                  sx={{
                    flex: "0 0 auto",
                    width: CARD_W,
                    scrollSnapAlign: "start",
                    display: "flex",
                    flexDirection: "column",
                    bgcolor: "#fff",
                    borderRadius: "12px",
                    overflow: "hidden",
                    textDecoration: "none",
                    color: "inherit",
                    boxShadow: "0 6px 18px rgba(15,40,70,0.06)",
                    transition: "box-shadow 0.25s ease, transform 0.25s ease",
                    "&:hover": { boxShadow: "0 20px 40px rgba(0,83,155,0.16)", transform: "translateY(-4px)" },
                    "&:hover .go": { transform: "translateX(4px)" },
                  }}
                >
                  {/* Pressure header */}
                  <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", px: 2.5, pt: 2, pb: 1.75, borderBottom: `3px solid ${BLUE}` }}>
                    <Box>
                      <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.16em", color: "text.secondary" }}>{psi ? "UP TO" : "\u00a0"}</Typography>
                      <Typography sx={{ fontWeight: 800, fontSize: { xs: "2rem", md: "2.3rem" }, lineHeight: 1, color: BLUE_DARK, letterSpacing: "-0.02em" }}>
                        {psi}
                        <Box component="span" className="no-caps" sx={{ fontSize: "1rem", fontWeight: 700, ml: 0.75, letterSpacing: 0, textTransform: "none !important" }}>psi</Box>
                      </Typography>
                    </Box>
                    <Typography sx={{ fontWeight: 800, fontSize: "0.9rem", color: "#B8C3D0", mb: 0.5 }}>{String(i + 1).padStart(2, "0")}</Typography>
                  </Box>
                  {/* Hero part on a studio backdrop */}
                  <StudioGroup srcs={[shot]} tone={toneAt3(i)} height={{ xs: 260, md: 280 }} sizes="(max-width: 600px) 75vw, 22vw" />
                  {/* Name */}
                  <Box sx={{ px: 2.5, pt: 2, pb: 2.5, flex: 1, display: "flex", flexDirection: "column" }}>
                    <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.25rem", lineHeight: 1.2 }}>{c.label}</Typography>
                    <Typography sx={{ mt: 1, color: "text.secondary", fontSize: "0.92rem", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: "4.5em" }}>
                      {c.description}
                    </Typography>
                    <Box sx={{ mt: "auto", pt: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Typography sx={{ color: "text.secondary", fontSize: "0.92rem" }}>{c.facts[0]}</Typography>
                      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: BLUE, fontWeight: 700, fontSize: "0.92rem" }}>
                        View range
                        <ArrowForwardIcon className="go" sx={{ fontSize: 18, transition: "transform 0.2s ease" }} />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              );
            })}

            {/* Last card: the whole range */}
            <Box sx={{ flex: "0 0 auto", width: CARD_W, scrollSnapAlign: "start", bgcolor: BLUE, color: "#fff", borderRadius: "12px", p: { xs: 3, md: 3.5 }, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 1.5, background: `linear-gradient(160deg, ${BLUE} 0%, ${BLUE_DARK} 100%)` }}>
              <Typography sx={{ fontWeight: 800, fontSize: { xs: "2.2rem", md: "2.5rem" }, lineHeight: 1, color: "inherit" }}>150,000<Box component="span" className="no-caps" sx={{ fontSize: "1rem", ml: 0.75, textTransform: "none !important" }}>psi</Box></Typography>
              <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.45rem", lineHeight: 1.2, color: "inherit" }}>Explore the full range</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.9)", fontSize: "0.98rem", lineHeight: 1.55 }}>
                Find parts by working pressure, see inside HIFLUX valves and fittings, and browse every series.
              </Typography>
              <Box sx={{ mt: 1 }}>
                <Link href="/products" style={{ textDecoration: "none" }}>
                  <Box component="span" sx={{ ...whiteButtonSx, borderRadius: RADIUS }}>
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                    View all products
                  </Box>
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
