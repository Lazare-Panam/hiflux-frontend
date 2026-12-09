"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import type { Structure } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND, CARD_RADIUS, LINE, cardSx } from "../configurator/styles";
import UnderlineTabs from "./UnderlineTabs";

type Props = {
  /** Band colour, set by SeriesDetails. */
  bg: string;
  structure: Structure;
  /** The configurator's current choices. */
  selection: Record<string, string>;
  /** Picks a value in the configurator (keeps both in step). */
  onSelect?: (option: string, value: string) => void;
};

/**
 * "Inside The Valve": the maker's labelled structure drawing for the body type,
 * beside a numbered list of what each labelled part does. The tabs follow the
 * configurator's body type and set it when clicked.
 */
export default function InsideTheValve({ structure, bg, selection, onSelect }: Props) {
  const { tabOption, drawings } = structure;
  const [local, setLocal] = useState(drawings[0]?.value ?? "");
  // The configurator's body type wins, then the visitor's own tab.
  const shown = drawings.find((d) => d.value === selection[tabOption]) ?? drawings.find((d) => d.value === local) ?? drawings[0];
  if (!shown) return null;

  const pick = (value: string) => {
    setLocal(value);
    onSelect?.(tabOption, value);
  };

  return (
    <DetailSection bg={bg} eyebrow="Construction" title={structure.title} sub={structure.sub}>

      <Box sx={cardSx}>
        <UnderlineTabs label={tabOption} items={drawings} value={shown.value} onChange={pick} />

        <Box sx={{ p: { xs: 2, md: 3.5 }, display: "grid", gap: { xs: 3, md: 5 }, alignItems: "center", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1fr)" } }}>
          {/* The drawings are small (350 px), so they are not stretched past about 1.3x. */}
          <Box sx={{ border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS, bgcolor: "#fff", p: { xs: 1.5, md: 2.5 }, display: "flex", justifyContent: "center" }}>
            <Box component="img" src={shown.src} alt={shown.alt} loading="lazy" sx={{ width: "100%", maxWidth: 460, height: "auto" }} />
          </Box>

          <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.75 }}>
            {shown.parts.map((part, i) => (
              <Box component="li" key={part.name} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                <Box sx={{ flexShrink: 0, width: 26, height: 26, borderRadius: "50%", bgcolor: BRAND, color: "#fff", fontWeight: 800, fontSize: "0.78rem", display: "grid", placeItems: "center", mt: 0.1 }}>{i + 1}</Box>
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: "0.95rem" }}>{part.name}</Typography>
                  <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", lineHeight: 1.6 }}>{part.text}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </DetailSection>
  );
}
