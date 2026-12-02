"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, BLUE_DARK, CONTENT_MAX, LINE, RADIUS, SectionTitle, StudioBackdrop, solidButtonSx, type Palette } from "@/app/Landing/ui";

// One studio colour per part, cycling like the category tiles above.
const TONES: Palette[] = ["blue", "warm", "lavender", "warmBlue"];

/** marks: [x%, y%, side] per part (same order as parts); side 1 = label to the right, -1 = left. */
export type Cutaway = { title: string; text: string; img: string; href: string; parts: string[]; cta: string; ratio: number; marks: number[][] };

// "A closer look inside": pick a part on the left to see its cutaway
// illustration with the main components labelled. Illustrations only (not
// dimensional drawings), so there is no drawing frame or title block.
export default function InsideHiflux({ items }: { items: Cutaway[] }) {
  const [i, setI] = useState(0);
  const [hot, setHot] = useState<number | null>(null);
  const cur = items[i];

  return (
    <Box component="section" sx={{ bgcolor: "#F3F5F8", py: { xs: 6, md: 9 } }}>
      <SectionTitle sub="See the main components inside HIFLUX valves and fittings.">A closer look inside</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "340px 1fr" }, gap: { xs: 2, md: 3 }, alignItems: "stretch" }}>
        {/* Drawing list */}
        <Box role="tablist" aria-label="Parts to look inside" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "1fr" }, gap: 1.25, alignContent: "start" }}>
          {items.map((c, n) => {
            const on = n === i;
            return (
              <Box
                key={c.title}
                component="button"
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => { setI(n); setHot(null); }}
                onMouseEnter={() => { setI(n); setHot(null); }}
                sx={{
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
                <Box sx={{ position: "relative", width: 64, height: 64, flexShrink: 0, borderRadius: RADIUS, overflow: "hidden", background: ["#E6F0FA", "#FCEBDD", "#EEECFA", "#F6EEE6"][n % 4] }}>
                  <Image src={c.img} alt="" fill sizes="64px" style={{ objectFit: "contain", padding: 4, mixBlendMode: "multiply" }} />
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

        {/* Drawing sheet */}
        <Box role="tabpanel" sx={{ bgcolor: "#fff", borderRadius: RADIUS, boxShadow: "0 18px 40px rgba(15,40,70,0.10)", p: { xs: 1.5, md: 2 } }}>
          <Box
            sx={{
              position: "relative",
              height: { xs: 340, md: 460 },
              borderRadius: RADIUS,
              bgcolor: "#F7F4F1",
              overflow: "hidden",
            }}
          >
            {/* studio backdrop in the part's colour */}
            <StudioBackdrop key={`bg-${i}`} palette={TONES[i % TONES.length]} horizon={66} />
            {/* Drawing box sized to the image's own ratio, so the labels sit on the parts */}
            <Box sx={{ position: "absolute", inset: "24px 24px 56px", containerType: "size", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box key={cur.img} sx={{ position: "relative", width: `min(100cqw, ${cur.ratio} * 100cqh)`, aspectRatio: String(cur.ratio), animation: "dwgIn 0.35s ease", "@keyframes dwgIn": { from: { opacity: 0, transform: "scale(0.97)" }, to: { opacity: 1, transform: "none" } } }}>
                <Image src={cur.img} alt={`Cutaway illustration of a HIFLUX ${cur.title.toLowerCase()}, main components labelled`} fill quality={90} sizes="(max-width: 900px) 90vw, 55vw" style={{ objectFit: "contain", mixBlendMode: "multiply" }} />
                {cur.marks.map(([x, y, side], n) => {
                  const right = side === 1;
                  const on = hot === n;
                  return (
                    <Box
                      key={n}
                      onMouseEnter={() => setHot(n)}
                      onMouseLeave={() => setHot(null)}
                      sx={{ position: "absolute", left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)", zIndex: on ? 3 : 2 }}
                    >
                      <Box sx={{ width: on ? 30 : 24, height: on ? 30 : 24, borderRadius: "50%", bgcolor: BLUE, color: "#fff", border: "2px solid #fff", boxShadow: on ? "0 0 0 4px rgba(0,114,188,0.3), 0 4px 10px rgba(0,40,90,0.35)" : "0 2px 6px rgba(0,40,90,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 800, transition: "all 0.15s ease", cursor: "default" }}>
                        {n + 1}
                      </Box>
                      {/* leader + label */}
                      <Box
                        sx={{
                          display: { xs: on ? "flex" : "none", md: "flex" },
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
                  <Box key={p} component="span" onMouseEnter={() => setHot(n)} onMouseLeave={() => setHot(null)} onClick={() => setHot(hot === n ? null : n)} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1, py: 0.4, border: `1px solid ${hot === n ? BLUE : LINE}`, bgcolor: hot === n ? "#EAF3FB" : "transparent", borderRadius: RADIUS, fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", transition: "all 0.15s ease" }}>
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
