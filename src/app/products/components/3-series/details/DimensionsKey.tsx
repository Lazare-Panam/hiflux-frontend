import { Box } from "@mui/material";
import type { Dimensions } from "@/app/products/data/seriesDetails";
import { legendApplies, type DimensionGroup } from "./dimensionsLogic";
import { BRAND, CONTROL_RADIUS, LINE, MONO, TINT } from "../configurator/styles";

/**
 * What the drawing letters mean, then the notes and the port drawings link: a
 * tinted key so it reads as part of the drawing. Used under the series page's
 * Dimensions tab and on each model's page.
 */
export default function DimensionsKey({ dims, only }: { dims: Dimensions; only?: DimensionGroup }) {
  // On one model's page, only the letters its drawing uses.
  const legend = only ? dims.legend.filter((n) => legendApplies(n, only.letters, only.hasBlock)) : dims.legend;
  return (
    <Box sx={{ mt: 3, p: { xs: 2, md: 2.5 }, bgcolor: TINT, border: `1px solid ${LINE}`, borderLeft: `3px solid ${BRAND}`, borderRadius: CONTROL_RADIUS, fontSize: "0.82rem", lineHeight: 1.6 }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(auto-fit, minmax(220px, 1fr))" }, gap: 1.25 }}>
        {legend.map((n) => {
          const [key, ...rest] = n.split(":");
          return (
            <Box key={n} sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
              <Box component="span" sx={{ flexShrink: 0, minWidth: 30, textAlign: "center", px: 0.75, py: 0.1, bgcolor: BRAND, color: "#fff", fontFamily: MONO, fontWeight: 700, fontSize: "0.75rem", borderRadius: CONTROL_RADIUS }}>{key.trim()}</Box>
              <Box component="span" sx={{ color: "text.primary" }}>{rest.join(":").trim()}</Box>
            </Box>
          );
        })}
      </Box>
      <Box sx={{ mt: 1.75, pt: 1.5, borderTop: `1px dashed ${LINE}`, color: "text.secondary", fontSize: "0.78rem" }}>
        {dims.notes.join(" ")}
        {dims.portDrawings && (
          <>
            {" "}Port, gland, collar and nipple drawings for each port code:{" "}
            <Box component="a" href={dims.portDrawings} target="_blank" rel="noopener noreferrer" sx={{ color: BRAND, fontWeight: 700 }}>
              see the Port Type pages of the datasheet
            </Box>
            .
          </>
        )}
      </Box>
    </Box>
  );
}
