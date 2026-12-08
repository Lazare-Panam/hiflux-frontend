"use client";

import { Box, Typography } from "@mui/material";
import { BLUE, CONTENT_MAX, LINE, RADIUS } from "@/app/Common/ui";
import { STOPS, bar, categoriesAre, fmt } from "./pressure";

/** White bar above the tiles once a pressure is picked: the count, pressure pills and "Show all". */
export default function PressureBar({ psi, count, onChoose }: { psi: number; count: number; onChoose: (psi: number | null) => void }) {
  return (
    <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", mb: { xs: 2, md: 2.5 }, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5, bgcolor: "#fff", borderRadius: RADIUS, borderLeft: `4px solid ${BLUE}`, px: 2.5, py: 1.5, boxShadow: "0 6px 18px rgba(0,30,70,0.06)" }}>
      <Typography sx={{ fontSize: "1rem" }}>
        <Box component="strong" sx={{ color: BLUE }}>{count}</Box> {categoriesAre(count)} rated to{" "}
        <Box component="strong">{fmt(psi)}</Box> <Box component="span" className="no-caps" sx={{ textTransform: "none !important" }}>psi ({bar(psi)} bar)</Box> or more.
      </Typography>
      <Box sx={{ display: "flex", gap: 1 }}>
        {STOPS.map((s) => (
          <Box key={s} component="button" type="button" onClick={() => onChoose(s)} sx={{ fontFamily: "inherit", cursor: "pointer", px: 1.25, py: 0.5, borderRadius: "999px", fontSize: "0.82rem", fontWeight: 700, border: `1px solid ${s === psi ? BLUE : LINE}`, bgcolor: s === psi ? BLUE : "#fff", color: s === psi ? "#fff" : "text.primary" }}>
            {fmt(s)}
          </Box>
        ))}
        <Box component="button" type="button" onClick={() => onChoose(null)} sx={{ fontFamily: "inherit", cursor: "pointer", px: 1.25, py: 0.5, borderRadius: "999px", fontSize: "0.82rem", fontWeight: 700, border: 0, bgcolor: "transparent", color: BLUE, textDecoration: "underline" }}>
          Show all
        </Box>
      </Box>
    </Box>
  );
}
