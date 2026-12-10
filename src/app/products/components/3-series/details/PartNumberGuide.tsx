"use client";

import { useRef, useState } from "react";
import { unitCaps } from "./dimensionsLogic";
import { Box, Typography } from "@mui/material";
import type { PartNumberGuide as Guide } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND, LINE, MONO, TINT, innerCardSx } from "../configurator/styles";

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
 * code. Hover or tap a box or a column to highlight the pair. Codes with an
 * image (the body types' flow patterns) show it under their meaning.
 */
export default function PartNumberGuide({ guide, images = {} }: { guide: Guide; images?: Record<string, string> }) {
  const [active, setActive] = useState<number | null>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  // Tapping a code box highlights it and brings its column into view (the
  // columns wrap onto more rows in a narrow panel).
  const pick = (i: number) => {
    setActive(i);
    columnsRef.current?.querySelector<HTMLElement>(`[data-col="${i}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  const { segments, example } = guide;
  const hover = (i: number) => ({ onMouseEnter: () => setActive(i), onMouseLeave: () => setActive(null) });

  const intro = (
    <>
      Every part number spells out the model.{" "}
      <Box component="span" className="no-caps" sx={{ fontFamily: MONO, fontWeight: 700, color: "text.primary" }}>
        {example}
      </Box>{" "}
      reads:{" "}
      {segments.map((s, i) => (
        <span key={s.label} className={unitCaps(meaningOf(s))}>
          {meaningOf(s)}
          {i < segments.length - 1 ? ", " : "."}
        </span>
      ))}
    </>
  );

  return (
    <DetailSection eyebrow="Ordering" title="How To Read The Part Number" sub={intro}>
      <Box sx={{ ...innerCardSx, p: { xs: 2, md: 3 } }}>
        {/* The example number, one large box per position */}
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap", gap: { xs: 0.75, sm: 1, md: 1.25 }, pb: { xs: 4, md: 5 } }}>
          {segments.map((s, i) => (
            <Box key={s.label} sx={{ display: "flex", alignItems: "center", gap: { xs: 0.75, sm: 1, md: 1.25 } }}>
              {s.code.startsWith("-") && (
                <Box aria-hidden sx={{ fontSize: { xs: "1.3rem", md: "2.2rem" }, fontWeight: 700, color: "text.secondary" }}>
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
                  minWidth: { xs: 40, sm: 64, md: 76 },
                  px: { xs: 0.75, md: 1.5 },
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
                <Box component="span" className="no-caps" sx={{ display: "block", fontFamily: MONO, fontWeight: 700, lineHeight: 1, fontSize: { xs: "1.3rem", sm: "2.2rem", md: "2.6rem" }, color: "text.primary" }}>
                  {bare(s.code)}
                </Box>
                <Box component="span" sx={{ position: "absolute", left: "50%", bottom: 0, transform: "translate(-50%, 50%)", display: "flex" }}>
                  <Num n={i + 1} on={active === i} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Every code for every position, one column each; they wrap onto more rows when the panel is narrow, so none is hidden */}
        <Box ref={columnsRef}>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(112px, 1fr))", gap: 1.25, alignItems: "start" }}>
            {segments.map((s, i) => (
              <Box key={s.label} data-col={i} {...hover(i)} sx={{ border: `1px solid ${active === i ? BRAND : LINE}`, borderRadius: "6px", overflow: "hidden", transition: "border-color 0.15s ease" }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.75, py: 1.1, px: 1, bgcolor: TINT, color: BRAND, fontWeight: 700, fontSize: "0.86rem" }}>
                  <Box component="span" sx={{ width: 22, height: 22, borderRadius: "50%", bgcolor: BRAND, color: "#fff", display: "grid", placeItems: "center", fontSize: "0.75rem", fontWeight: 800 }}>
                    {i + 1}
                  </Box>
                  {s.label}
                </Box>
                {s.options.map((o) => {
                  const inExample = o.code === s.code;
                  return (
                    <Box key={o.code} sx={{ display: "flex", gap: 1, px: 1.25, py: 1, fontSize: "0.86rem", borderTop: `1px solid ${LINE}`, bgcolor: inExample ? TINT : "#fff", fontWeight: inExample ? 700 : 400 }}>
                      <Box component="span" className="no-caps" sx={{ fontFamily: MONO, fontWeight: 700, color: BRAND, minWidth: 26, flexShrink: 0 }}>
                        {bare(o.code)}
                      </Box>
                      <Box component="span" sx={{ display: "grid", gap: 0.75 }}>
                        <span className={unitCaps(o.meaning)}>{o.meaning}</span>
                        {images[o.code] && (
                          <Box component="img" src={images[o.code]} alt={`${o.meaning} flow pattern`} loading="lazy" sx={{ width: 44, height: 44, objectFit: "contain", bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: "4px", p: 0.25 }} />
                        )}
                      </Box>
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
