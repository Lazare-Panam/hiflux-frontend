"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, LINE, RADIUS, solidButtonSx } from "@/app/Common/ui";
import type { Cutaway } from "./cutawayLayout";

/** Under the drawing: title, short text, a numbered chip per part, and the button. */
export default function PartsCaption({
  cur,
  hot,
  setHot,
}: {
  cur: Cutaway;
  hot: number | null;
  setHot: (n: number | null) => void;
}) {
  return (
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
  );
}
