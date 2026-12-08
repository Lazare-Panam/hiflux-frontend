"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, LINE, RADIUS, StudioGroup, toneAt3 } from "@/app/Common/ui";
import { SPAN, type ExplorerCategory } from "./pressure";

/**
 * One category in the mosaic: studio photo, name, series links. The first
 * tile is big. Categories not rated for the chosen pressure fade to grey.
 */
export default function CategoryTile({ c, index, lit }: { c: ExplorerCategory; index: number; lit: boolean }) {
  const big = index === 0;
  return (
    <Box
      id={c.id}
      sx={{
        gridColumn: SPAN(index),
        gridRow: SPAN(index),
        scrollMarginTop: 110,
        display: "flex",
        flexDirection: "column",
        bgcolor: "#fff",
        borderRadius: RADIUS,
        overflow: "hidden",
        opacity: lit ? 1 : 0.35,
        filter: lit ? "none" : "grayscale(1)",
        transition: "opacity 0.3s ease, filter 0.3s ease, box-shadow 0.2s ease",
        "&:hover": { boxShadow: "0 14px 30px rgba(0,83,155,0.14)" },
        "&:hover .go": { transform: "translateX(4px)" },
      }}
    >
      <Link href={c.href} aria-label={c.label} style={{ display: "block", flex: big ? 1 : "none" }}>
        <StudioGroup srcs={c.shots} tone={toneAt3(index)} height={big ? { xs: 240, lg: "100%" } : { xs: 200, md: 210 }} tag={c.tag} sizes={big ? "(max-width: 900px) 90vw, 40vw" : "(max-width: 600px) 45vw, 12vw"} />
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
}
