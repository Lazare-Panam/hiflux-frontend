import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import type { SeriesCategory } from "@/api/useSeriesCatalog";
import SectionTitle from "./SectionTitle";
import { BRAND } from "./styles";

/** "Overview" text and the ticked "Key features" list, under the photo. */
export default function OverviewAndFeatures({ category }: { category: SeriesCategory }) {
  return (
    <Box sx={{ mt: { xs: 5, md: 6 } }}>
      {category.description && (
        <Box>
          <SectionTitle>Overview</SectionTitle>
          <Typography sx={{ color: "text.secondary", fontSize: "1.02rem", lineHeight: 1.8, mb: 4 }}>{category.description}</Typography>
        </Box>
      )}
      {category.keyFeatures && category.keyFeatures.length > 0 && (
        <Box>
          <SectionTitle>Key features</SectionTitle>
          <Box sx={{ display: "grid", gap: 1.25 }}>
            {category.keyFeatures.map((feat, i) => (
              <Box key={i} sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                <Box sx={{ width: 26, height: 26, borderRadius: "50%", bgcolor: BRAND, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <CheckIcon sx={{ fontSize: 15, color: "#fff" }} />
                </Box>
                <Typography sx={{ fontSize: "0.95rem", fontWeight: 500 }}>{feat}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
