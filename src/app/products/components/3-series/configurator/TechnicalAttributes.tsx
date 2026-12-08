import { Box } from "@mui/material";
import SectionTitle from "./SectionTitle";
import { MAXW } from "./styles";

/** Light-blue band at the bottom: a two-column table of every attribute. */
export default function TechnicalAttributes({ rows }: { rows: [string, string][] }) {
  if (rows.length === 0) return null;
  return (
    <Box sx={{ bgcolor: "#F3F8FC", py: { xs: 7, md: 10 } }}>
      <Box sx={{ maxWidth: MAXW, mx: "auto", px: { xs: 3, md: 6 } }}>
        <SectionTitle>Technical attributes</SectionTitle>
        <Box sx={{ borderRadius: "20px", overflow: "hidden", bgcolor: "#fff", boxShadow: "0 12px 40px rgba(0,0,0,0.06)", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, columnGap: 4, px: { xs: 0, md: 2 } }}>
          {rows.map(([label, value]) => (
            <Box key={label} sx={{ display: "flex", gap: 2, px: { xs: 2.5, md: 1.5 }, py: 1.75, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
              <Box sx={{ width: { xs: 120, sm: 190 }, flexShrink: 0, fontSize: "0.85rem", color: "text.secondary" }}>{label}</Box>
              <Box sx={{ fontSize: "0.88rem", fontWeight: 600 }}>{value}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
