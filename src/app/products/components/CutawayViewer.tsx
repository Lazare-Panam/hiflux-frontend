"use client";

/**
 * "A closer look inside" on the Products page: HIFLUX catalogue cutaway
 * drawings with each part labelled (data in products/data/cutaways.ts).
 * Not to be confused with Landing/FactoryMosaic.tsx (homepage factory photos).
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { BLUE, BLUE_DARK, CONTENT_MAX, LINE, RADIUS, SectionTitle, StudioBackdrop, solidButtonSx, type Palette } from "@/app/Common/ui";

// One studio colour per part, cycling like the category tiles above.
const TONES: Palette[] = ["blue", "warm", "lavender", "warmBlue"];

/** marks: [x%, y%, side] per part (same order as parts), taken from where HIFLUX's own
 *  catalogue callouts point; side 1 = label to the right, -1 = left.
 *  cols: for crowded drawings, labels line up in a left column (right edge at cols[0] %)
 *  and a right column (left edge at cols[1] %), spaced so they never overlap, with a
 *  pointer line from each label to its part, as in the HIFLUX catalogue. */
export type Cutaway = { title: string; text: string; img: string; photo?: string; href: string; parts: string[]; cta: string; ratio: number; marks: number[][]; cols?: [number, number] };

const ROW = 30; // px between label rows in a column

/** Spread label rows (px) down a column so no two are closer than ROW. */
function spread(ys: number[], h: number): number[] {
  const out = [...ys];
  for (let k = 1; k < out.length; k++) out[k] = Math.max(out[k], out[k - 1] + ROW);
  for (let k = out.length - 1; k >= 0; k--) out[k] = Math.min(out[k], (k === out.length - 1 ? h - ROW / 2 : out[k + 1] - ROW));
  for (let k = 0; k < out.length; k++) out[k] = Math.max(out[k], k === 0 ? ROW / 2 : out[k - 1] + ROW);
  return out;
}

/** Where each label sits (y in px) when the drawing uses columns. */
function columnLayout(c: Cutaway, h: number): Record<number, number> {
  const rows: Record<number, number> = {};
  for (const side of [-1, 1]) {
    const idx = c.marks.map((m, n) => ({ n, y: (m[1] / 100) * h, s: m[2] })).filter((m) => m.s === side).sort((a, b) => a.y - b.y);
    const ys = spread(idx.map((m) => m.y), h);
    idx.forEach((m, k) => { rows[m.n] = ys[k]; });
  }
  return rows;
}

// "A closer look inside": pick a part on the left to see its cutaway
// illustration with the main components labelled. Illustrations only (not
// dimensional drawings), so there is no drawing frame or title block.
export default function CutawayViewer({ items }: { items: Cutaway[] }) {
  const [i, setI] = useState(0);
  const [hot, setHot] = useState<number | null>(null);
  const cur = items[i];

  // Height of the drawing box, so column labels can be spaced in pixels.
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxH, setBoxH] = useState(0);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxH(el.clientHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [i]);
  const rows = cur.cols && boxH ? columnLayout(cur, boxH) : null;

  // Phones: the list is one swipeable row, so keep the chosen part in view.
  const listRef = useRef<HTMLDivElement>(null);
  const pick = (n: number) => {
    const k = (n + items.length) % items.length;
    setI(k);
    setHot(null);
    const list = listRef.current;
    const tab = list?.children[k] as HTMLElement | undefined;
    if (list && tab && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  return (
    <Box component="section" sx={{ bgcolor: "#F3F5F8", py: { xs: 6, md: 9 } }}>
      <SectionTitle sub="See the main components inside HIFLUX valves and fittings.">A closer look inside</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "340px 1fr" }, gap: { xs: 2, md: 3 }, alignItems: "stretch" }}>
        {/* Drawing list */}
        {/* Phones: one swipeable row right above the drawing; desktop: a column */}
        <Box
          ref={listRef}
          role="tablist"
          aria-label="Parts to look inside"
          sx={{
            display: "grid",
            gridAutoFlow: { xs: "column", md: "row" },
            gridAutoColumns: { xs: "minmax(168px, 46%)", sm: "minmax(200px, 30%)", md: "auto" },
            gridTemplateColumns: { md: "1fr" },
            gap: { xs: 1, md: 0.75 },
            alignContent: "start",
            overflowX: { xs: "auto", md: "visible" },
            scrollSnapType: { xs: "x mandatory", md: "none" },
            scrollPaddingInline: 16,
            mx: { xs: -2, md: 0 },
            px: { xs: 2, md: 0 },
            py: { xs: 0.5, md: 0 },
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {items.map((c, n) => {
            const on = n === i;
            return (
              <Box
                key={c.title}
                component="button"
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => pick(n)}
                onMouseEnter={(e) => { if (e.nativeEvent instanceof MouseEvent && window.matchMedia("(hover: hover)").matches) { setI(n); setHot(null); } }}
                sx={{
                  scrollSnapAlign: "start",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  p: 1,
                  pr: 1.5,
                  textAlign: "left",
                  fontFamily: "inherit",
                  cursor: "pointer",
                  bgcolor: "#fff",
                  border: `1px solid ${on ? BLUE : LINE}`,
                  borderLeft: `4px solid ${on ? BLUE : "transparent"}`,
                  borderRadius: RADIUS,
                  boxShadow: on ? "0 10px 24px rgba(0,83,155,0.12)" : "none",
                  transition: "all 0.2s ease",
                  "&:hover": { borderColor: BLUE },
                }}
              >
                <Box sx={{ position: "relative", width: { xs: 48, md: 44 }, height: { xs: 48, md: 44 }, flexShrink: 0, borderRadius: RADIUS, overflow: "hidden", background: ["#E6F0FA", "#FCEBDD", "#EEECFA", "#F6EEE6"][n % 4] }}>
                  <Image src={c.photo ?? c.img} alt="" fill sizes="48px" style={{ objectFit: "contain", padding: 4, mixBlendMode: "multiply" }} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", color: on ? BLUE : "text.secondary" }}>
                    {String(n + 1).padStart(2, "0")}
                  </Typography>
                  <Typography sx={{ fontWeight: 700, fontSize: { xs: "0.92rem", md: "1.02rem" }, lineHeight: 1.2, color: on ? BLUE_DARK : "text.primary" }}>{c.title}</Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

        <Typography sx={{ display: { xs: "block", md: "none" }, mt: -1, textAlign: "center", color: "text.secondary", fontSize: "0.78rem" }}>
          Swipe for more parts · Tap a number on the drawing to name it
        </Typography>

        {/* Drawing sheet */}
        <Box role="tabpanel" sx={{ bgcolor: "#fff", borderRadius: RADIUS, boxShadow: "0 18px 40px rgba(15,40,70,0.10)", p: { xs: 1.5, md: 2 } }}>
          <Box
            sx={{
              position: "relative",
              height: { xs: 360, md: 580 },
              borderRadius: RADIUS,
              bgcolor: "#F7F4F1",
              overflow: "hidden",
            }}
          >
            {/* studio backdrop in the part's colour */}
            <StudioBackdrop key={`bg-${i}`} palette={TONES[i % TONES.length]} horizon={66} />
            {/* Drawing box sized to the image's own ratio, so the labels sit on the parts */}
            {/* Drawing box sized to the image's own ratio, so the labels sit on the parts.
                The left inset leaves room for the "The Real Part" card, so it never covers the drawing. */}
            <Box sx={{ position: "absolute", top: 24, right: 24, bottom: 56, left: cur.photo ? { xs: 24, sm: 136, md: 230 } : 24, containerType: "size", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box ref={boxRef} key={cur.img} sx={{ position: "relative", width: `min(100cqw, ${cur.ratio} * 100cqh)`, aspectRatio: String(cur.ratio), animation: "dwgIn 0.35s ease", "@keyframes dwgIn": { from: { opacity: 0, transform: "scale(0.97)" }, to: { opacity: 1, transform: "none" } } }}>
                <Image src={cur.img} alt={`Cutaway illustration of a HIFLUX ${cur.title.toLowerCase()}, main components labelled`} fill quality={90} sizes="(max-width: 900px) 90vw, 55vw" style={{ objectFit: "contain" }} />

                {/* Column layout: pointer lines from each part to its label */}
                {cur.cols && rows && (
                  <Box component="svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none", zIndex: 1 }}>
                    {cur.marks.map(([x, y, side], n) => (
                      <line key={n} x1={x} y1={y} x2={side === 1 ? cur.cols![1] : cur.cols![0]} y2={(rows[n] / boxH) * 100} stroke={BLUE} strokeWidth={hot === n ? 2.5 : 1.5} vectorEffect="non-scaling-stroke" />
                    ))}
                  </Box>
                )}
                {cur.cols && rows &&
                  cur.marks.map(([, , side], n) => {
                    const on = hot === n;
                    return (
                      <Box
                        key={`l${n}`}
                        onMouseEnter={() => setHot(n)}
                        onMouseLeave={() => setHot(null)}
                        sx={{ display: { xs: "none", md: "block" }, position: "absolute", top: rows[n], ...(side === 1 ? { left: `${cur.cols![1]}%` } : { right: `${100 - cur.cols![0]}%` }), transform: "translateY(-50%)", zIndex: on ? 4 : 3, px: 1, py: 0.3, bgcolor: on ? BLUE : "#fff", color: on ? "#fff" : BLUE_DARK, border: `1.5px solid ${BLUE}`, borderRadius: RADIUS, fontSize: "0.76rem", fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 2px 6px rgba(0,40,90,0.15)", transition: "all 0.15s ease", cursor: "default" }}
                      >
                        <Box component="span" sx={{ mr: 0.6, opacity: 0.7 }}>{n + 1}</Box>
                        {cur.parts[n]}
                      </Box>
                    );
                  })}

                {cur.marks.map(([x, y, side], n) => {
                  const right = side === 1;
                  const on = hot === n;
                  const col = !!cur.cols;
                  const size = on ? 28 : col ? 20 : 24;
                  return (
                    <Box
                      key={n}
                      onMouseEnter={() => setHot(n)}
                      onMouseLeave={() => setHot(null)}
                      onClick={() => setHot(hot === n ? null : n)}
                      sx={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)", zIndex: on ? 5 : 2 }}
                    >
                      <Box sx={{ width: size, height: size, borderRadius: "50%", bgcolor: BLUE, color: "#fff", border: "2px solid #fff", boxShadow: on ? "0 0 0 4px rgba(0,114,188,0.3), 0 4px 10px rgba(0,40,90,0.35)" : "0 2px 6px rgba(0,40,90,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: col ? "0.66rem" : "0.75rem", fontWeight: 800, transition: "all 0.15s ease", cursor: "pointer" }}>
                        {n + 1}
                      </Box>
                      {/* leader + label beside the dot (drawings without columns; on phones, the tapped part only) */}
                      <Box
                        sx={{
                          display: { xs: on ? "flex" : "none", md: col ? "none" : "flex" },
                          position: "absolute",
                          top: "50%",
                          [right ? "left" : "right"]: "100%",
                          transform: "translateY(-50%)",
                          alignItems: "center",
                          flexDirection: right ? "row" : "row-reverse",
                          pointerEvents: "none",
                        }}
                      >
                        <Box sx={{ width: { xs: 18, md: 44 }, borderTop: `1.5px solid ${BLUE}` }} />
                        <Box sx={{ px: 1, py: 0.35, bgcolor: on ? BLUE : "#fff", color: on ? "#fff" : BLUE_DARK, border: `1.5px solid ${BLUE}`, borderRadius: RADIUS, fontSize: "0.78rem", fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 2px 6px rgba(0,40,90,0.15)", transition: "all 0.15s ease" }}>
                          {cur.parts[n]}
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
            {cur.photo && (
              <Box key={`ph-${i}`} sx={{ display: { xs: "none", sm: "block" }, position: "absolute", left: { xs: 10, md: 16 }, top: { xs: 10, md: 16 }, zIndex: 4, width: { xs: 104, md: 190 }, bgcolor: "#fff", borderRadius: RADIUS, boxShadow: "0 10px 24px rgba(15,40,70,0.16)", overflow: "hidden", animation: "dwgIn 0.35s ease" }}>
                <Box sx={{ position: "relative", aspectRatio: "1 / 1" }}>
                  <Image src={cur.photo} alt={`HIFLUX ${cur.title.toLowerCase()}`} fill quality={90} sizes="(max-width: 900px) 104px, 190px" style={{ objectFit: "contain", padding: 6 }} />
                </Box>
                <Typography sx={{ borderTop: `1px solid ${LINE}`, textAlign: "center", fontSize: { xs: "0.68rem", md: "0.78rem" }, fontWeight: 700, color: BLUE_DARK, py: 0.6 }}>The Real Part</Typography>
              </Box>
            )}
            <Box sx={{ display: { xs: "flex", sm: "none" }, position: "absolute", left: 10, top: 10, zIndex: 6, alignItems: "center", gap: 0.5, bgcolor: "#fff", borderRadius: "999px", boxShadow: "0 4px 12px rgba(15,40,70,0.14)", p: 0.4 }}>
              <Box component="button" type="button" aria-label="Previous part" onClick={() => pick(i - 1)} sx={{ width: 34, height: 34, border: 0, borderRadius: "50%", bgcolor: "transparent", color: BLUE, display: "grid", placeItems: "center", cursor: "pointer", p: 0 }}>
                <ChevronLeftIcon />
              </Box>
              <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: BLUE_DARK, minWidth: 48, textAlign: "center" }}>
                {String(i + 1).padStart(2, "0")} / {items.length}
              </Typography>
              <Box component="button" type="button" aria-label="Next part" onClick={() => pick(i + 1)} sx={{ width: 34, height: 34, border: 0, borderRadius: "50%", bgcolor: "transparent", color: BLUE, display: "grid", placeItems: "center", cursor: "pointer", p: 0 }}>
                <ChevronRightIcon />
              </Box>
            </Box>
            <Typography sx={{ position: "absolute", right: 12, bottom: 8, fontSize: "0.72rem", color: "text.secondary" }}>
              Illustration only, not to scale
            </Typography>
          </Box>

          {/* description + parts */}
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 2, mt: 2.5, px: { md: 1 } }}>
            <Box sx={{ flex: "1 1 360px", minWidth: 0 }}>
              <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.3rem", md: "1.5rem" }, lineHeight: 1.2 }}>{cur.title}</Typography>
              <Typography sx={{ mt: 0.5, color: "text.secondary", fontSize: "1rem", lineHeight: 1.55 }}>{cur.text}</Typography>
              <Box sx={{ mt: 1.5, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                {cur.parts.map((p, n) => (
                  <Box key={n} component="span" onMouseEnter={() => setHot(n)} onMouseLeave={() => setHot(null)} onClick={() => setHot(hot === n ? null : n)} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1, py: 0.4, border: `1px solid ${hot === n ? BLUE : LINE}`, bgcolor: hot === n ? "#EAF3FB" : "transparent", borderRadius: RADIUS, fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.15s ease" }}>
                    <Box component="span" sx={{ width: 18, height: 18, borderRadius: "50%", bgcolor: BLUE, color: "#fff", fontSize: "0.68rem", fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{n + 1}</Box>
                    {p}
                  </Box>
                ))}
              </Box>
            </Box>
            <Link href={cur.href} style={{ textDecoration: "none" }}>
              <Box component="span" sx={solidButtonSx}>
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
                {cur.cta}
              </Box>
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
