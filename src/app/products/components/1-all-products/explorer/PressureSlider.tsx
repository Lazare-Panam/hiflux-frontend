"use client";

import { Box, Typography } from "@mui/material";
import { BLUE, BLUE_DARK } from "@/app/Common/ui";
import { STOPS, bar, categoriesAre, fmt, sliderFill } from "./pressure";

/**
 * "Find by pressure": five knobs on a track, and a line saying how many
 * categories are rated for the chosen pressure.
 */
export default function PressureSlider({
  psi,
  count,
  total,
  onChoose,
}: {
  psi: number | null;
  count: number;
  total: number;
  onChoose: (psi: number | null) => void;
}) {
  return (
    <>
      {/* Slider: one row of five equal columns; the track runs from the
          centre of the first column to the centre of the last, so every
          knob sits exactly on it. */}
      <Box role="radiogroup" aria-label="Working pressure" sx={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>
        <Box aria-hidden sx={{ position: "absolute", left: "10%", right: "10%", top: 13, height: 6, borderRadius: "3px", bgcolor: "#E4ECF4", boxShadow: "inset 0 1px 2px rgba(15,40,70,0.12)" }}>
          <Box sx={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${sliderFill(psi)}%`, borderRadius: "3px", background: `linear-gradient(90deg, #8FC0E6 0%, ${BLUE} 55%, ${BLUE_DARK} 100%)`, transition: "width 0.35s ease" }} />
        </Box>
        {STOPS.map((s) => {
          const on = psi === s;
          const lit = psi === null || s <= psi;
          return (
            <Box
              key={s}
              component="button"
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChoose(on ? null : s)}
              sx={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", border: 0, bgcolor: "transparent", cursor: "pointer", fontFamily: "inherit", p: 0, color: "text.primary", "&:hover .knob": { transform: "scale(1.15)" }, "&:focus-visible .knob": { outline: `2px solid ${BLUE}`, outlineOffset: 3 } }}
            >
              <Box sx={{ height: 32, display: "flex", alignItems: "center" }}>
                <Box
                  className="knob"
                  sx={{
                    width: on ? 26 : 18,
                    height: on ? 26 : 18,
                    borderRadius: "50%",
                    bgcolor: on ? BLUE : "#fff",
                    border: on ? "4px solid #fff" : `2px solid ${lit ? BLUE : "#B8CCE0"}`,
                    boxShadow: on ? `0 0 0 2px ${BLUE}, 0 4px 12px rgba(0,114,188,0.35)` : "0 1px 3px rgba(15,40,70,0.18)",
                    transition: "all 0.2s ease",
                  }}
                />
              </Box>
              <Typography sx={{ mt: 1, fontWeight: 700, fontSize: { xs: "0.82rem", md: "1.05rem" }, color: on ? BLUE : "text.primary", lineHeight: 1.1 }}>{fmt(s)}</Typography>
              <Typography sx={{ mt: 0.25, fontSize: { xs: "0.68rem", md: "0.8rem" }, color: "text.secondary", lineHeight: 1.2, textTransform: "none !important" }}>
                psi · {bar(s)} bar
              </Typography>
            </Box>
          );
        })}
      </Box>
      <Typography aria-live="polite" sx={{ textAlign: "center", mt: 2.5, color: "text.secondary", fontSize: "0.98rem" }}>
        {psi === null ? (
          <>All {total} categories shown. Pick a pressure above.</>
        ) : (
          <>
            <Box component="strong" sx={{ color: BLUE }}>{count}</Box> {categoriesAre(count)} rated to {fmt(psi)} psi or more.{" "}
            <Box component="button" type="button" onClick={() => onChoose(null)} sx={{ border: 0, bgcolor: "transparent", color: BLUE, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", p: 0, textDecoration: "underline" }}>
              Show all
            </Box>
          </>
        )}
      </Typography>
    </>
  );
}
