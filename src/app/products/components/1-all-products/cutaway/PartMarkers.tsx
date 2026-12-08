"use client";

import { Box } from "@mui/material";
import { BLUE, BLUE_DARK, RADIUS } from "@/app/Common/ui";
import type { Cutaway } from "./cutawayLayout";

/**
 * Numbered blue dots on the drawing. Drawings without columns also get a short
 * line and label beside each dot; on phones only the tapped part's label shows.
 */
export default function PartMarkers({
  cur,
  hot,
  setHot,
}: {
  cur: Cutaway;
  hot: number | null;
  setHot: (n: number | null) => void;
}) {
  const col = !!cur.cols;
  return (
    <>
      {cur.marks.map(([x, y, side], n) => {
        const right = side === 1;
        const on = hot === n;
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
    </>
  );
}
