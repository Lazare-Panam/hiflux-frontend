import { Box } from "@mui/material";
import DetailSection from "../details/DetailSection";
import { BRAND, LINE, TINT, innerCardSx } from "./styles";
import { unitCaps } from "../details/dimensionsLogic";

/** Every attribute of the series, one per row, with light blue on every other row. */
export default function TechnicalAttributes({ rows }: { rows: [string, string][] }) {
  return (
    <DetailSection eyebrow="Specification" title="Technical Attributes" sub="Everything this series covers, across all its models.">
      <Box sx={innerCardSx}>
        {rows.map(([label, value], i) => (
          <Box key={label} sx={{ display: "flex", gap: 2, px: { xs: 2, md: 2.5 }, py: 1.6, bgcolor: i % 2 ? TINT : "#fff", borderBottom: i === rows.length - 1 ? "none" : `1px solid ${LINE}` }}>
            <Box sx={{ width: { xs: 115, sm: 170 }, flexShrink: 0, fontSize: "0.85rem", fontWeight: 700, color: BRAND }}>{label}</Box>
            <Box className={unitCaps(value)} sx={{ fontSize: "0.88rem", fontWeight: 600 }}>{value}</Box>
          </Box>
        ))}
      </Box>
    </DetailSection>
  );
}
