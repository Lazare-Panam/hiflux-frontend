import { Box } from "@mui/material";
import DetailSection from "../details/DetailSection";
import { BRAND, LINE, TINT, cardSx } from "./styles";

/** Two-column table of every attribute of the series. */
export default function TechnicalAttributes({ rows, bg }: { rows: [string, string][]; bg: string }) {
  return (
    <DetailSection bg={bg} eyebrow="Specification" title="Technical Attributes" sub="Everything this series covers, across all its models.">
      <Box sx={{ ...cardSx, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
        {rows.map(([label, value], i) => (
          // Light blue on every other pair of cells, so the two columns read as rows.
          <Box key={label} sx={{ display: "flex", gap: 2, px: { xs: 2.5, md: 3 }, py: 1.75, borderBottom: { xs: i === rows.length - 1 ? "none" : `1px solid ${LINE}`, md: i >= rows.length - (rows.length % 2 || 2) ? "none" : `1px solid ${LINE}` }, borderLeft: { md: i % 2 ? `1px solid ${LINE}` : "none" }, bgcolor: { xs: i % 2 ? TINT : "#fff", md: Math.floor(i / 2) % 2 ? TINT : "#fff" } }}>
            <Box sx={{ width: { xs: 120, sm: 190 }, flexShrink: 0, fontSize: "0.85rem", fontWeight: 700, color: BRAND }}>{label}</Box>
            <Box sx={{ fontSize: "0.88rem", fontWeight: 600 }}>{value}</Box>
          </Box>
        ))}
      </Box>
    </DetailSection>
  );
}
