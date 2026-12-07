"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, LINE, PANEL_BLUE, RADIUS } from "@/app/Landing/ui";
import type { ValveGuideEntry } from "../../data/valveGuide";
import SectionHeader from "./SectionHeader";
import Wide from "./Wide";

/**
 * "How Each Valve Works": one card per type with the manufacturer's diagram,
 * a one-line purpose, how it works and key features, linking to the type.
 * Schwer's Description / Function tabs, shown together on the page.
 */
export default function ValveGuide({ entries, hrefFor }: { entries: ValveGuideEntry[]; hrefFor?: Record<string, string> }) {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader eyebrow="Description & Function" title="How Each Valve Works" sub="What each type does and how it is built, from HIFLUX's own product information and drawings." />
        <Box sx={{ display: "grid", gap: { xs: 2, md: 2.5 }, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" } }}>
          {entries.map((e) => {
            const href = hrefFor?.[e.type];
            return (
              <Box key={e.type} component="article" sx={{ display: "flex", flexDirection: "column", border: `1px solid ${LINE}`, borderRadius: RADIUS, overflow: "hidden", bgcolor: "#fff" }}>
                <Box sx={{ position: "relative", height: 240, bgcolor: "#fff", borderBottom: `1px solid ${LINE}` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- manufacturer drawings (GIF), shown as-is */}
                  <img src={e.diagram.src} alt={e.diagram.alt} loading="lazy" style={{ position: "absolute", inset: 16, width: "calc(100% - 32px)", height: "calc(100% - 32px)", objectFit: "contain" }} />
                  {e.diagram.caption && (
                    <Box sx={{ position: "absolute", left: 10, bottom: 8, fontSize: "0.7rem", fontWeight: 700, color: "text.secondary", letterSpacing: "0.04em" }}>{e.diagram.caption}</Box>
                  )}
                </Box>
                <Box sx={{ p: { xs: 2.25, md: 2.75 }, display: "flex", flexDirection: "column", flex: 1 }}>
                  <Typography component="h3" sx={{ fontWeight: 800, fontSize: "1.25rem" }}>{e.type}</Typography>
                  <Typography sx={{ mt: 0.25, fontWeight: 700, fontSize: "0.9rem", color: BLUE }}>{e.tagline}</Typography>
                  <Typography sx={{ mt: 1.25, fontSize: "0.93rem", lineHeight: 1.65, color: "text.secondary" }}>{e.text}</Typography>
                  <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: 1.75, display: "grid", gap: 0.9 }}>
                    {e.features.map((f) => (
                      <Box component="li" key={f} sx={{ display: "flex", gap: 1, alignItems: "flex-start", fontSize: "0.88rem", lineHeight: 1.45 }}>
                        <Box sx={{ flexShrink: 0, mt: "1px", width: 18, height: 18, borderRadius: "50%", display: "grid", placeItems: "center", bgcolor: PANEL_BLUE, color: BLUE }}>
                          <CheckIcon sx={{ fontSize: 13 }} />
                        </Box>
                        {f}
                      </Box>
                    ))}
                  </Box>
                  {href && (
                    <Box component={Link} href={href} sx={{ mt: "auto", pt: 2.25, display: "inline-flex", alignItems: "center", gap: 0.5, fontWeight: 700, fontSize: "0.92rem", color: BLUE, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                      View {e.type}s <ArrowForwardIcon sx={{ fontSize: 17 }} />
                    </Box>
                  )}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Wide>
    </Box>
  );
}
