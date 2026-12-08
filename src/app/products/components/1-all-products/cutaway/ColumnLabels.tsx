"use client";

import { Box } from "@mui/material";
import { BLUE, BLUE_DARK, RADIUS } from "@/app/Common/ui";
import type { Cutaway } from "./cutawayLayout";

/**
 * Crowded drawings (desktop only): labels in a left and a right column, with
 * a pointer line from each part to its label, as in the HIFLUX catalogue.
 */
export default function ColumnLabels({
  cur,
  cols,
  rows,
  boxH,
  hot,
  setHot,
}: {
  cur: Cutaway;
  cols: [number, number];
  /** label y positions in px, from columnLayout() */
  rows: Record<number, number>;
  boxH: number;
  hot: number | null;
  setHot: (n: number | null) => void;
}) {
  return (
    <>
      <Box component="svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none", zIndex: 1 }}>
        {cur.marks.map(([x, y, side], n) => (
          <line key={n} x1={x} y1={y} x2={side === 1 ? cols[1] : cols[0]} y2={(rows[n] / boxH) * 100} stroke={BLUE} strokeWidth={hot === n ? 2.5 : 1.5} vectorEffect="non-scaling-stroke" />
        ))}
      </Box>
      {cur.marks.map(([, , side], n) => {
        const on = hot === n;
        return (
          <Box
            key={`l${n}`}
            onMouseEnter={() => setHot(n)}
            onMouseLeave={() => setHot(null)}
            sx={{ display: { xs: "none", md: "block" }, position: "absolute", top: rows[n], ...(side === 1 ? { left: `${cols[1]}%` } : { right: `${100 - cols[0]}%` }), transform: "translateY(-50%)", zIndex: on ? 4 : 3, px: 1, py: 0.3, bgcolor: on ? BLUE : "#fff", color: on ? "#fff" : BLUE_DARK, border: `1.5px solid ${BLUE}`, borderRadius: RADIUS, fontSize: "0.76rem", fontWeight: 700, whiteSpace: "nowrap", boxShadow: "0 2px 6px rgba(0,40,90,0.15)", transition: "all 0.15s ease", cursor: "default" }}
          >
            <Box component="span" sx={{ mr: 0.6, opacity: 0.7 }}>{n + 1}</Box>
            {cur.parts[n]}
          </Box>
        );
      })}
    </>
  );
}
