"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import Wide from "./Wide";
import { BLUE, LINE, PANEL_BLUE, RADIUS } from "@/app/Landing/ui";
import type { PartNumberGuide as Guide } from "../../data/partNumbers";
import SectionHeader from "./SectionHeader";

/**
 * "How To Read A Part Number": the example part number split into its
 * positions. Hover or tap a position to see what it means and the other codes
 * that can go there. Data in data/partNumbers.ts.
 */
export default function PartNumberGuide({ guide }: { guide: Guide }) {
  const [active, setActive] = useState(0);
  const seg = guide.segments[active];
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Ordering"
          title="How To Read A HIFLUX Part Number"
          sub="Every model number spells out the valve. Pick a part of the number to see what it means."
        />

        <Box sx={{ border: `1px solid ${LINE}`, borderRadius: RADIUS, overflow: "hidden" }}>
          {/* The number, one button per position */}
          <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: { xs: 0.75, md: 1.25 }, px: 2, pt: { xs: 3, md: 4 }, pb: { xs: 2.5, md: 3 }, bgcolor: "#FAFCFE" }}>
            {guide.segments.map((s, i) => {
              const on = i === active;
              return (
                <Box
                  key={s.label}
                  component="button"
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 0.75,
                    border: 0,
                    bgcolor: "transparent",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    p: 0,
                  }}
                >
                  <Box
                    sx={{
                      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                      fontWeight: 700,
                      fontSize: { xs: "1.5rem", md: "2.6rem" },
                      lineHeight: 1,
                      px: { xs: 1, md: 1.75 },
                      py: { xs: 0.75, md: 1.1 },
                      borderRadius: RADIUS,
                      color: on ? "#fff" : "text.primary",
                      bgcolor: on ? BLUE : "#fff",
                      border: `1px solid ${on ? BLUE : LINE}`,
                      transition: "background-color 0.15s ease, color 0.15s ease",
                    }}
                  >
                    {s.code}
                  </Box>
                  <Box sx={{ fontSize: { xs: "0.68rem", md: "0.78rem" }, fontWeight: 700, letterSpacing: "0.06em", color: on ? BLUE : "text.secondary" }}>{s.label}</Box>
                </Box>
              );
            })}
          </Box>

          {/* What the picked position means */}
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.6fr)" }, borderTop: `1px solid ${LINE}` }}>
            <Box sx={{ p: { xs: 2.5, md: 3.5 }, bgcolor: PANEL_BLUE }}>
              <Typography sx={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.12em", color: BLUE }}>{seg.label}</Typography>
              <Typography sx={{ mt: 0.75, fontWeight: 800, fontSize: { xs: "1.25rem", md: "1.5rem" } }}>
                {seg.code.replace(/^-/, "")} = {seg.meaning}
              </Typography>
              <Typography sx={{ mt: 2, color: "text.secondary", fontSize: "0.95rem", lineHeight: 1.6 }}>
                <Box component="strong" sx={{ color: "text.primary", fontFamily: "ui-monospace, Menlo, monospace" }}>{guide.example}</Box> reads: {guide.reads}.
              </Typography>
            </Box>
            <Box sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <Typography sx={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.12em", color: "text.secondary", mb: 1.5 }}>Other Codes Here</Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {seg.others.map((o) => (
                  <Box key={o} sx={{ px: 1.25, py: 0.6, border: `1px solid ${LINE}`, borderRadius: RADIUS, fontSize: "0.88rem", bgcolor: "#fff" }}>
                    {o}
                  </Box>
                ))}
              </Box>
              <Typography sx={{ mt: 2.5, fontSize: "0.92rem", color: "text.secondary" }}>
                Have a part number already?{" "}
                <Link href="/product-index" style={{ color: BLUE, fontWeight: 700 }}>
                  Search The Product Index
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Wide>
    </Box>
  );
}
