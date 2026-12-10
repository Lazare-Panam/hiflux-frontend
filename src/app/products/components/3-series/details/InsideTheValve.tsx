"use client";

import { Box, Typography } from "@mui/material";
import type { Structure } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND } from "../configurator/styles";
import ShowingFor from "./ShowingFor";

type Props = {
  /** The family's structure drawings. */
  structure: Structure;
  /** The configurator's current choices. */
  selection: Record<string, string>;
  /** Body type shown before one is picked (the family's starting model). */
  start?: string;
};

/**
 * "Inside The Valve": the maker's labelled structure drawing for the body type,
 * beside a numbered list of what each labelled part does. It shows the body
 * type picked in the configurator (the starting model's before one is picked).
 */
export default function InsideTheValve({ structure, selection, start }: Props) {
  const { tabOption, drawings } = structure;
  const shown = drawings.find((d) => d.value === (selection[tabOption] ?? start)) ?? drawings[0];
  if (!shown) return null;

  return (
    <DetailSection eyebrow="Construction" title={structure.title} sub={structure.sub}>
      <ShowingFor values={[shown.label]} />
      {/* A wide, short drawing (check valve cutaways) goes full width above the list; a tall one beside it. */}
      <Box sx={{ display: "grid", gap: { xs: 3, md: 5 }, alignItems: "start", gridTemplateColumns: { xs: "1fr", md: shown.wide ? "1fr" : "minmax(0, 1fr) minmax(0, 1fr)" } }}>
        {/* The drawings are small, so they are not stretched past about 1.3x. */}
        <Box component="img" src={shown.src} alt={shown.alt} loading="lazy" sx={{ display: "block", mx: "auto", width: "100%", maxWidth: shown.wide ? 680 : 460, height: "auto" }} />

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
    </DetailSection>
  );
}
