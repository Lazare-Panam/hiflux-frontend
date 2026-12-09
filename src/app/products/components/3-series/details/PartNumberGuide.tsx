"use client";

import { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import type { PartNumberGuide as Guide } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND, LINE, MONO, TINT, cardSx } from "../configurator/styles";

type Segment = Guide["segments"][number];

/** Code without the dash some positions start with ("-S" -> "S"). */
const bare = (code: string) => code.replace(/^-/, "");
const meaningOf = (s: Segment) => s.options.find((o) => o.code === s.code)?.meaning ?? "";

/** Numbered circle tying a code box to its column, as in the catalogue. */
function Num({ n, on }: { n: number; on: boolean }) {
  return (
    <Box component="span" sx={{ width: 26, height: 26, borderRadius: "50%", display: "inline-grid", placeItems: "center", fontSize: "0.78rem", fontWeight: 800, border: `1.5px solid ${BRAND}`, bgcolor: on ? BRAND : "#fff", color: on ? "#fff" : BRAND }}>
      {n}
    </Box>
  );
}

/**
 * "How to read the part number", laid out like HIFLUX's Numbering page: the
 * example in large numbered boxes, then one column per position listing every
 * code. Hover or tap a box or a column to highlight the pair.
 */
export default function PartNumberGuide({ guide, bg }: { guide: Guide; bg: string }) {
  const [active, setActive] = useState<number | null>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  // Tapping a code box highlights it and slides its column into view (the
  // columns scroll sideways on phones; on desktop they all fit, so nothing moves).
  const pick = (i: number) => {
    setActive(i);
    const row = columnsRef.current;
    const col = row?.querySelector<HTMLElement>(`[data-col="${i}"]`);
    if (row && col) row.scrollTo({ left: col.offsetLeft - (row.clientWidth - col.offsetWidth) / 2, behavior: "smooth" });
  };
  const { segments, example } = guide;
  const hover = (i: number) => ({ onMouseEnter: () => setActive(i), onMouseLeave: () => setActive(null) });

  const intro = (
    <>
      Every part number spells out the model.{" "}
      <Box component="span" className="no-caps" sx={{ fontFamily: MONO, fontWeight: 700, color: "text.primary" }}>
        {example}
      </Box>{" "}
      reads: {segments.map(meaningOf).join(", ")}.
    </>
  );

  return (
    <DetailSection bg={bg} eyebrow="Ordering" title="How To Read The Part Number" sub={intro}>
      <Box sx={{ ...cardSx, p: { xs: 2, md: 4 } }}>
        {/* The example number, one large box per position */}
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap", gap: { xs: 0.75, sm: 1, md: 1.75 }, pb: { xs: 4, md: 5 } }}>
          {segments.map((s, i) => (
            <Box key={s.label} sx={{ display: "flex", alignItems: "center", gap: { xs: 0.75, sm: 1, md: 1.75 } }}>
              {s.code.startsWith("-") && (
                <Box aria-hidden sx={{ fontSize: { xs: "1.3rem", md: "3rem" }, fontWeight: 700, color: "text.secondary" }}>
                  -
                </Box>
              )}
              <Box
                component="button"
                type="button"
                aria-label={`${s.label}: ${bare(s.code)}, ${meaningOf(s)}`}
                {...hover(i)}
                onClick={() => pick(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                sx={{
                  position: "relative",
                  minWidth: { xs: 40, sm: 64, md: 96 },
                  px: { xs: 0.75, md: 2 },
                  pt: { xs: 1.5, md: 2.5 },
                  pb: { xs: 2.5, md: 3.5 },
                  cursor: "pointer",
                  fontFamily: "inherit",
                  borderRadius: "6px",
                  border: `2px solid ${active === i ? BRAND : "rgba(15,40,70,0.25)"}`,
                  bgcolor: active === i ? TINT : "#fff",
                  transition: "border-color 0.15s ease, background-color 0.15s ease",
                }}
              >
                <Box component="span" className="no-caps" sx={{ display: "block", fontFamily: MONO, fontWeight: 700, lineHeight: 1, fontSize: { xs: "1.3rem", sm: "2.4rem", md: "3.6rem" }, color: "text.primary" }}>
                  {bare(s.code)}
                </Box>
                <Box component="span" sx={{ position: "absolute", left: "50%", bottom: 0, transform: "translate(-50%, 50%)", display: "flex" }}>
                  <Num n={i + 1} on={active === i} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Every code for every position, one column each (scrolls sideways on phones) */}
        <Box ref={columnsRef} sx={{ position: "relative", overflowX: "auto", mx: { xs: -2, md: 0 }, px: { xs: 2, md: 0 } }}>
          <Box sx={{ display: "grid", gridTemplateColumns: `repeat(${segments.length}, minmax(150px, 1fr))`, gap: 1.5, alignItems: "start" }}>
            {segments.map((s, i) => (
              <Box key={s.label} data-col={i} {...hover(i)} sx={{ border: `1px solid ${active === i ? BRAND : LINE}`, borderRadius: "6px", overflow: "hidden", transition: "border-color 0.15s ease" }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, py: 1.25, bgcolor: BRAND, color: "#fff", fontWeight: 700, fontSize: "0.95rem" }}>
                  <Box component="span" sx={{ width: 22, height: 22, borderRadius: "50%", bgcolor: "#fff", color: BRAND, display: "grid", placeItems: "center", fontSize: "0.75rem", fontWeight: 800 }}>
                    {i + 1}
                  </Box>
                  {s.label}
                </Box>
                {s.options.map((o) => {
                  const inExample = o.code === s.code;
                  return (
                    <Box key={o.code} sx={{ display: "flex", gap: 1, px: 1.75, py: 1.1, fontSize: "0.9rem", borderTop: `1px solid ${LINE}`, bgcolor: inExample ? TINT : "#fff", fontWeight: inExample ? 700 : 400 }}>
                      <Box component="span" className="no-caps" sx={{ fontFamily: MONO, fontWeight: 700, color: BRAND, minWidth: 28 }}>
                        {bare(o.code)}
                      </Box>
                      <Box component="span">{o.meaning}</Box>
                    </Box>
                  );
                })}
              </Box>
            ))}
          </Box>
        </Box>
        <Typography sx={{ mt: 2, fontSize: "0.82rem", color: "text.secondary" }}>Shaded rows are the codes used in {example}.</Typography>
      </Box>
    </DetailSection>
  );
}
