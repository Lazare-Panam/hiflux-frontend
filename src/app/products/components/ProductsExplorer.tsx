"use client";

import { useRef, useState } from "react";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ManageSearchOutlinedIcon from "@mui/icons-material/ManageSearchOutlined";
import { BLUE, BLUE_DARK, CONTENT_MAX, GREY_BG, LINE, RADIUS, StudioGroup, StudioShowcase, solidButtonSx, toneAt3, whiteButtonSx } from "@/app/Landing/ui";

export type ExplorerCategory = {
  id: string;
  label: string;
  href: string;
  description: string;
  maxPsi: number;
  tag?: string;
  image: string;
  shots: string[];
  series: { label: string; href: string; maxPsi: number | null; models: number; minPrice: number | null }[];
};

// Pressure stops on the scale, with bar for UK/EU buyers (1 psi = 0.0689476 bar).
const STOPS = [6000, 20000, 60000, 100000, 150000];
const EYEBROW = { letterSpacing: "0.18em", fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase !important" } as const;
const fmt = (n: number) => n.toLocaleString("en-GB");
const bar = (psi: number) => fmt(Math.round(psi * 0.0689476));

// Mosaic: the first category is the large feature tile (2 × 2 on desktop).
const SPAN = (i: number) => (i === 0 ? { lg: "span 2 / span 2" } : {});

/**
 * Pressure finder + category mosaic. Pick a working pressure on the scale and
 * the categories rated for it stay lit; the others fade back. Hiflux's own
 * idea (pressure is what the range is known for); the studio backdrops carry
 * the Schwer-inspired look.
 */
export default function ProductsExplorer({ categories }: { categories: ExplorerCategory[] }) {
  const [psi, setPsiState] = useState<number | null>(null);
  const mosaic = useRef<HTMLDivElement>(null);
  // Picking a pressure also brings the matching categories into view.
  const setPsi = (v: number | null) => {
    setPsiState(v);
    if (v === null) return;
    // Our own eased scroll (starts at once, ~0.6 s): the target is re-measured
    // every frame, so the page never stops short or jumps at the end.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = () => {
      const el = mosaic.current;
      const bar = document.querySelector(".MuiAppBar-root")?.getBoundingClientRect().height ?? 0;
      return el ? el.getBoundingClientRect().top + window.scrollY - bar : window.scrollY;
    };
    const from = window.scrollY;
    // The glide itself always runs (trackpad momentum from reaching the panel
    // would otherwise cancel it); only the short correction after landing
    // gives way if the visitor scrolls themselves.
    let cancelled = false;
    const cancel = () => { cancelled = true; };
    let t0 = -1;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now: number) => {
      if (t0 < 0) t0 = now;
      const p = reduce ? 1 : Math.min(1, (now - t0) / 600);
      window.scrollTo({ top: from + (target() - from) * ease(p), behavior: "instant" as ScrollBehavior });
      if (p < 1) requestAnimationFrame(step);
      else settle(now);
    };
    // If anything above shifts just after landing (late fonts or images), stay on the grid.
    const done = () => {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    };
    const settle = (start: number) => {
      window.addEventListener("wheel", cancel, { once: true, passive: true });
      window.addEventListener("touchstart", cancel, { once: true, passive: true });
      const fix = (now: number) => {
        if (cancelled) return done();
        const d = target() - window.scrollY;
        if (Math.abs(d) > 2) window.scrollTo({ top: target(), behavior: "instant" as ScrollBehavior });
        if (now - start < 600) requestAnimationFrame(fix);
        else done();
      };
      requestAnimationFrame(fix);
    };
    requestAnimationFrame(step);
  };
  const matches = (c: ExplorerCategory) => psi === null || c.maxPsi >= psi;
  const count = categories.filter(matches).length;
  const pos = psi === null ? 100 : (STOPS.indexOf(psi) / (STOPS.length - 1)) * 100;

  return (
    <Box component="section">
      {/* Top: wide studio banner (one part per category) with the title, then the pressure panel overlapping it */}
      <Box sx={{ pb: { xs: 5, md: 7 } }}>
      <StudioShowcase srcs={categories.map((c) => c.image)}>
        <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 2.5, md: 3 } }}>
          <PageBreadcrumbs tone="dark" items={[{ label: "Products" }]} />
          <Box sx={{ textAlign: "center", maxWidth: 820, mx: "auto", mt: { xs: 2, md: 2 } }}>
            <Typography sx={{ ...EYEBROW, color: BLUE }}>Our range</Typography>
            <Typography component="h1" sx={{ mt: 1, fontSize: { xs: "2.1rem", md: "3.3rem" }, fontWeight: 700, lineHeight: 1.05 }}>
              HIFLUX High-Pressure Products
            </Typography>
            <Box aria-hidden sx={{ display: "flex", justifyContent: "center", gap: 0.75, mt: 2 }}>
              <Box sx={{ width: 56, height: 4, bgcolor: BLUE, borderRadius: "2px" }} />
              <Box sx={{ width: 14, height: 4, bgcolor: "#B3ACE6", borderRadius: "2px" }} />
            </Box>
            <Typography sx={{ color: "text.primary", opacity: 0.78, fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.65, mt: 2 }}>
              Valves, fittings, tubing, unions and adapters, regulators, LOK fittings and valves, and pressure,
              temperature and flow instruments, rated up to 150,000 psi depending on the series. Genuine HIFLUX product,
              traceable to the manufacturer, with certification copies on request.
            </Typography>
          </Box>
        </Box>
      </StudioShowcase>
      <Box sx={{ maxWidth: 1100, mx: "auto", px: { xs: 2, md: 4 }, mt: { xs: -5, sm: -6, md: -7 }, position: "relative", zIndex: 2 }}>
      <Box sx={{ bgcolor: "#fff", borderRadius: RADIUS, borderTop: `3px solid ${BLUE}`, boxShadow: "0 18px 40px rgba(0,30,70,0.08)", px: { xs: 1.5, md: 4 }, pt: { xs: 2.5, md: 3 }, pb: { xs: 2.5, md: 3 } }}>
        <Typography sx={{ textAlign: "center", fontWeight: 700, fontSize: { xs: "1.1rem", md: "1.3rem" }, letterSpacing: "0.08em", textTransform: "uppercase !important" }}>Find by pressure</Typography>
        <Typography sx={{ textAlign: "center", color: "text.secondary", fontSize: "0.95rem", mt: 0.5, mb: 3 }}>
          Choose your working pressure to see which categories are rated for it.
        </Typography>
        {/* Slider: one row of five equal columns; the track runs from the
            centre of the first column to the centre of the last, so every
            knob sits exactly on it. */}
        <Box role="radiogroup" aria-label="Working pressure" sx={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>
          <Box aria-hidden sx={{ position: "absolute", left: "10%", right: "10%", top: 13, height: 6, borderRadius: "3px", bgcolor: "#E4ECF4", boxShadow: "inset 0 1px 2px rgba(15,40,70,0.12)" }}>
            <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pos}%`, borderRadius: "3px", background: `linear-gradient(90deg, #8FC0E6 0%, ${BLUE} 55%, ${BLUE_DARK} 100%)`, transition: "width 0.35s ease" }} />
          </Box>
          {STOPS.map((s) => {
            const on = psi === s;
            const lit = psi === null || s <= psi;
            return (
              <Box
                key={s}
                component="button"
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPsi(on ? null : s)}
                sx={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", border: 0, bgcolor: "transparent", cursor: "pointer", fontFamily: "inherit", p: 0, color: "text.primary", "&:hover .knob": { transform: "scale(1.15)" }, "&:focus-visible .knob": { outline: `2px solid ${BLUE}`, outlineOffset: 3 } }}
              >
                <Box sx={{ height: 32, display: "flex", alignItems: "center" }}>
                  <Box
                    className="knob"
                    sx={{
                      width: on ? 26 : 18,
                      height: on ? 26 : 18,
                      borderRadius: "50%",
                      bgcolor: on ? BLUE : "#fff",
                      border: on ? "4px solid #fff" : `2px solid ${lit ? BLUE : "#B8CCE0"}`,
                      boxShadow: on ? `0 0 0 2px ${BLUE}, 0 4px 12px rgba(0,114,188,0.35)` : "0 1px 3px rgba(15,40,70,0.18)",
                      transition: "all 0.2s ease",
                    }}
                  />
                </Box>
                <Typography sx={{ mt: 1, fontWeight: 700, fontSize: { xs: "0.82rem", md: "1.05rem" }, color: on ? BLUE : "text.primary", lineHeight: 1.1 }}>{fmt(s)}</Typography>
                <Typography sx={{ mt: 0.25, fontSize: { xs: "0.68rem", md: "0.8rem" }, color: "text.secondary", lineHeight: 1.2, textTransform: "none !important" }}>
                  psi · {bar(s)} bar
                </Typography>
              </Box>
            );
          })}
        </Box>
        <Typography aria-live="polite" sx={{ textAlign: "center", mt: 2.5, color: "text.secondary", fontSize: "0.98rem" }}>
          {psi === null ? (
            <>All {categories.length} categories shown. Pick a pressure above.</>
          ) : (
            <>
              <Box component="strong" sx={{ color: BLUE }}>{count}</Box> {count === 1 ? "category is" : "categories are"} rated to {fmt(psi)} psi or more.{" "}
              <Box component="button" type="button" onClick={() => setPsi(null)} sx={{ border: 0, bgcolor: "transparent", color: BLUE, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", p: 0, textDecoration: "underline" }}>
                Show all
              </Box>
            </>
          )}
        </Typography>
      </Box>
      </Box>
      </Box>

      {/* Mosaic */}
      <Box ref={mosaic} sx={{ bgcolor: GREY_BG, px: { xs: 2, md: 4 }, py: { xs: 4, md: 6 } }}>
        {psi !== null && (
          <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", mb: { xs: 2, md: 2.5 }, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5, bgcolor: "#fff", borderRadius: RADIUS, borderLeft: `4px solid ${BLUE}`, px: 2.5, py: 1.5, boxShadow: "0 6px 18px rgba(0,30,70,0.06)" }}>
            <Typography sx={{ fontSize: "1rem" }}>
              <Box component="strong" sx={{ color: BLUE }}>{count}</Box> {count === 1 ? "category is" : "categories are"} rated to{" "}
              <Box component="strong">{fmt(psi)}</Box> <Box component="span" className="no-caps" sx={{ textTransform: "none !important" }}>psi ({bar(psi)} bar)</Box> or more.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {STOPS.map((s) => (
                <Box key={s} component="button" type="button" onClick={() => setPsiState(s)} sx={{ fontFamily: "inherit", cursor: "pointer", px: 1.25, py: 0.5, borderRadius: "999px", fontSize: "0.82rem", fontWeight: 700, border: `1px solid ${s === psi ? BLUE : LINE}`, bgcolor: s === psi ? BLUE : "#fff", color: s === psi ? "#fff" : "text.primary" }}>
                  {fmt(s)}
                </Box>
              ))}
              <Box component="button" type="button" onClick={() => setPsiState(null)} sx={{ fontFamily: "inherit", cursor: "pointer", px: 1.25, py: 0.5, borderRadius: "999px", fontSize: "0.82rem", fontWeight: 700, border: 0, bgcolor: "transparent", color: BLUE, textDecoration: "underline" }}>
                Show all
              </Box>
            </Box>
          </Box>
        )}
        <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gridAutoFlow: "dense", gap: { xs: 2, md: 2.5 } }}>
          {categories.map((c, i) => {
            const on = matches(c);
            const big = i === 0;
            return (
              <Box
                key={c.id}
                id={c.id}
                sx={{
                  gridColumn: SPAN(i),
                  gridRow: SPAN(i),
                  scrollMarginTop: 110,
                  display: "flex",
                  flexDirection: "column",
                  bgcolor: "#fff",
                  borderRadius: RADIUS,
                  overflow: "hidden",
                  opacity: on ? 1 : 0.35,
                  filter: on ? "none" : "grayscale(1)",
                  transition: "opacity 0.3s ease, filter 0.3s ease, box-shadow 0.2s ease",
                  "&:hover": { boxShadow: "0 14px 30px rgba(0,83,155,0.14)" },
                  "&:hover .go": { transform: "translateX(4px)" },
                }}
              >
                <Link href={c.href} aria-label={c.label} style={{ display: "block", flex: big ? 1 : "none" }}>
                  <StudioGroup srcs={c.shots} tone={toneAt3(i)} height={big ? { xs: 240, lg: "100%" } : { xs: 200, md: 210 }} tag={c.tag} sizes={big ? "(max-width: 900px) 90vw, 40vw" : "(max-width: 600px) 45vw, 12vw"} />
                </Link>
                <Box sx={{ px: 2, pt: 1.75, pb: 2, borderTop: `3px solid ${BLUE}`, ...(big ? { minHeight: { lg: 170 } } : {}) }}>
                  <Link href={c.href} style={{ textDecoration: "none", color: "inherit", display: "flex", alignItems: "center", gap: 12 }}>
                    <Typography component="h2" sx={{ flex: 1, fontWeight: 700, fontSize: big ? { xs: "1.25rem", md: "1.6rem" } : "1.2rem", lineHeight: 1.2 }}>
                      {c.label}
                    </Typography>
                    <ArrowForwardIcon className="go" sx={{ fontSize: 20, color: BLUE, transition: "transform 0.2s ease" }} />
                  </Link>
                  {big && <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: "0.98rem", lineHeight: 1.5 }}>{c.description}</Typography>}
                  {/* Series quick links */}
                  <Box sx={{ mt: 1.25, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                    {c.series.map((s) => (
                      <Link key={s.href} href={s.href} style={{ textDecoration: "none" }}>
                        <Box component="span" sx={{ display: "inline-block", px: 1, py: 0.35, border: `1px solid ${LINE}`, borderRadius: RADIUS, fontSize: "0.82rem", fontWeight: 600, color: "text.secondary", transition: "all 0.2s ease", "&:hover": { borderColor: BLUE, color: BLUE } }}>
                          {s.label}
                        </Box>
                      </Link>
                    ))}
                  </Box>
                </Box>
              </Box>
            );
          })}

          {/* Fills the last row: help finding a part */}
          <Box sx={{ gridColumn: { sm: "span 2" }, bgcolor: BLUE, color: "#fff", borderRadius: RADIUS, p: { xs: 3, md: 4 }, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1.5 }}>
            <ManageSearchOutlinedIcon sx={{ fontSize: 40, opacity: 0.9 }} />
            <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.4rem", md: "1.7rem" }, lineHeight: 1.15, color: "inherit" }}>
              Can&apos;t find your part?
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.9)", fontSize: "1rem", lineHeight: 1.55 }}>
              Search every model by part number, or send us the pressure, tube size and connection and we&apos;ll match the HIFLUX part.
            </Typography>
            <Box sx={{ display: "flex", gap: 1.25, flexWrap: "wrap", mt: 0.5 }}>
              <Link href="/product-index" style={{ textDecoration: "none" }}>
                <Box component="span" sx={whiteButtonSx}>
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  Product index
                </Box>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Box component="span" sx={{ ...solidButtonSx, bgcolor: "transparent", borderColor: "rgba(255,255,255,0.8)", "&:hover": { bgcolor: "rgba(255,255,255,0.12)", borderColor: "#fff" } }}>
                  Ask our team
                </Box>
              </Link>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
