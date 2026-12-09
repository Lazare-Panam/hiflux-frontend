import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import type { SeriesCategory } from "@/api/useSeriesCatalog";
import DetailSection from "../details/DetailSection";
import { BRAND, CARD_RADIUS, LINE } from "./styles";

/**
 * "About This Range": the series' overview text as the intro line, then its
 * key features as one row of equal tiles (both from the API).
 */
export default function OverviewAndFeatures({ category, bg }: { category: SeriesCategory; bg: string }) {
  const features = category.keyFeatures ?? [];
  return (
    <DetailSection bg={bg} eyebrow="Overview" title="About This Range" sub={category.description}>
      {features.length > 0 && (
        <Box component="ul" aria-label="Key features" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: { xs: 1.25, md: 2 }, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", md: `repeat(${Math.min(features.length, 5)}, minmax(0, 1fr))` } }}>
          {features.map((feat) => (
            <Box component="li" key={feat} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: { xs: 1.75, md: 2.25 }, bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS, borderTop: `3px solid ${BRAND}` }}>
              <Box sx={{ width: 28, height: 28, borderRadius: "50%", bgcolor: BRAND, display: "grid", placeItems: "center", flexShrink: 0 }}>
                <CheckIcon sx={{ fontSize: 16, color: "#fff" }} />
              </Box>
              <Typography sx={{ fontSize: "0.95rem", fontWeight: 700, lineHeight: 1.35 }}>{feat}</Typography>
            </Box>
          ))}
        </Box>
      )}
    </DetailSection>
  );
}
