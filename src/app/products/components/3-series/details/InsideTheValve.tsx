"use client";

import { Box, Typography } from "@mui/material";
import { withUnits } from "../../shared/withUnits";
import type { Structure } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND, LINE } from "../configurator/styles";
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
  // A long list under a full-width drawing reads down two columns (ball valve: 17 parts).
  const twoColumns = shown.wide && shown.parts.length > 6;

  return (
    <DetailSection eyebrow="Construction" title={structure.title} sub={structure.sub}>
      <ShowingFor values={[shown.label]} />
      {/* A wide drawing (check valve cutaways, ball valve sections) goes full width above the list; a tall one beside it. */}
      <Box sx={{ display: "grid", gap: { xs: 3, md: 5 }, alignItems: "start", gridTemplateColumns: { xs: "1fr", md: shown.wide ? "1fr" : "minmax(0, 1fr) minmax(0, 1fr)" } }}>
        {/* The drawings are small, so they are not stretched past about 1.3x. */}
        <Box component="img" src={shown.src} alt={shown.alt} loading="lazy" sx={{ display: "block", mx: "auto", width: "100%", maxWidth: shown.wide ? 680 : 460, height: "auto" }} />

        <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, ...(twoColumns ? { columnCount: { xs: 1, md: 2 }, columnGap: 5 } : { display: "grid", gap: 1.75 }) }}>
          {shown.parts.map((part, i) => (
            <Box component="li" key={part.name} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", ...(twoColumns && { breakInside: "avoid", mb: 1.75 }) }}>
              <Box sx={{ flexShrink: 0, width: 26, height: 26, borderRadius: "50%", bgcolor: BRAND, color: "#fff", fontWeight: 800, fontSize: "0.78rem", display: "grid", placeItems: "center", mt: 0.1 }}>{i + 1}</Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: "0.95rem" }}>{part.name}</Typography>
                <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", lineHeight: 1.6 }}>{withUnits(part.text)}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* How to work it (ball valve handle positions; air operated valve operation and air control). */}
      {(Array.isArray(shown.handle) ? shown.handle : shown.handle ? [shown.handle] : []).map((how) => (
        <Box key={how.src} sx={{ mt: { xs: 4, md: 5 }, pt: { xs: 3, md: 4 }, borderTop: `1px solid ${LINE}` }}>
          <Typography sx={{ fontWeight: 800, fontSize: "1.05rem" }}>{how.title ?? "Handle Positions"}</Typography>
          <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", lineHeight: 1.6, mt: 0.5, mb: 2.5 }}>{withUnits(how.text)}</Typography>
          {/* With steps, the photo sits beside the numbered steps; without, it is shown alone. */}
          <Box sx={{ display: "grid", gap: { xs: 3, md: 5 }, alignItems: "center", gridTemplateColumns: { xs: "1fr", md: how.steps ? "minmax(0, 1fr) minmax(0, 1fr)" : "1fr" } }}>
            <Box component="img" src={how.src} alt={how.alt} loading="lazy" sx={{ display: "block", mx: "auto", width: "100%", maxWidth: how.maxWidth ?? 680, height: "auto" }} />
            {how.steps && (
              <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.5 }}>
                {how.steps.map((step, i) => (
                  <Box component="li" key={step} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                    <Box sx={{ flexShrink: 0, width: 24, height: 24, borderRadius: "50%", border: `1.5px solid ${BRAND}`, color: BRAND, fontWeight: 800, fontSize: "0.75rem", display: "grid", placeItems: "center" }}>{i + 1}</Box>
                    <Typography sx={{ fontSize: "0.9rem", lineHeight: 1.6 }}>{withUnits(step)}</Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      ))}
    </DetailSection>
  );
}
