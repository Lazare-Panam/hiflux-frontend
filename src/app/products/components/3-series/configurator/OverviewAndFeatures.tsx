import { Box } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import type { SeriesCategory } from "@/api/useSeriesCatalog";
import DetailSection from "../details/DetailSection";
import { BRAND, LINE, innerCardSx } from "./styles";

/**
 * "About This Range" under the specification table, styled like the panel's
 * other sections: eyebrow and heading, the overview text, then the key
 * features as rows in one card (both from the API).
 */
export default function OverviewAndFeatures({ category }: { category: SeriesCategory }) {
  const features = category.keyFeatures ?? [];
  if (!category.description && features.length === 0) return null;
  return (
    <Box sx={{ mt: { xs: 4, md: 5 }, pt: { xs: 4, md: 5 }, borderTop: `1px solid ${LINE}` }}>
      <DetailSection eyebrow="Overview" title="About This Range" sub={category.description}>
        {features.length > 0 && (
          <Box component="ul" aria-label="Key features" sx={{ ...innerCardSx, listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" } }}>
            {features.map((feat, i) => (
              <Box
                component="li"
                key={feat}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.25,
                  px: { xs: 2, md: 2.5 },
                  py: 1.6,
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  // Lines between rows; on two columns, a line between the columns too.
                  borderTop: { xs: i > 0 ? `1px solid ${LINE}` : "none", sm: i > 1 ? `1px solid ${LINE}` : "none" },
                  borderLeft: { sm: i % 2 ? `1px solid ${LINE}` : "none" },
                  // An odd last feature fills the row instead of leaving a half-empty cell.
                  gridColumn: { sm: i === features.length - 1 && i % 2 === 0 ? "1 / -1" : "auto" },
                }}
              >
                <CheckIcon sx={{ fontSize: 18, color: BRAND, flexShrink: 0 }} />
                {feat}
              </Box>
            ))}
          </Box>
        )}
      </DetailSection>
    </Box>
  );
}
