"use client";

import { Box, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { BLUE, BLUE_DARK } from "@/app/Common/ui";

const arrowSx = { width: 34, height: 34, border: 0, borderRadius: "50%", bgcolor: "transparent", color: BLUE, display: "grid", placeItems: "center", cursor: "pointer", p: 0 } as const;

/** Phones only: "‹ 03 / 8 ›" in the drawing's corner. */
export default function PhonePager({ current, total, onPick }: { current: number; total: number; onPick: (n: number) => void }) {
  return (
    <Box sx={{ display: { xs: "flex", sm: "none" }, position: "absolute", left: 10, top: 10, zIndex: 6, alignItems: "center", gap: 0.5, bgcolor: "#fff", borderRadius: "999px", boxShadow: "0 4px 12px rgba(15,40,70,0.14)", p: 0.4 }}>
      <Box component="button" type="button" aria-label="Previous part" onClick={() => onPick(current - 1)} sx={arrowSx}>
        <ChevronLeftIcon />
      </Box>
      <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: BLUE_DARK, minWidth: 48, textAlign: "center" }}>
        {String(current + 1).padStart(2, "0")} / {total}
      </Typography>
      <Box component="button" type="button" aria-label="Next part" onClick={() => onPick(current + 1)} sx={arrowSx}>
        <ChevronRightIcon />
      </Box>
    </Box>
  );
}
