import { Box } from "@mui/material";
import { BRAND, LINE } from "./styles";

/**
 * Key figures under the product photo (pressure, tube size, body, seat), styled
 * like the stat card on the category pages: big blue value, grey label below.
 * One line from tablet up, two per row on phones.
 */
export default function SpecStrip({ stats }: { stats: [string, string][] }) {
  if (stats.length === 0) return null;
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: `repeat(${stats.length}, minmax(0, 1fr))` }, bgcolor: "#fff", borderTop: `1px solid ${LINE}` }}>
      {stats.map(([label, value], i) => (
        <Box key={label} sx={{ px: { xs: 1.75, md: 1.5 }, py: { xs: 1.75, md: 1.5 }, borderLeft: { xs: i % 2 ? `1px solid ${LINE}` : "none", sm: i > 0 ? `1px solid ${LINE}` : "none" }, borderTop: { xs: i > 1 ? `1px solid ${LINE}` : "none", sm: "none" } }}>
          <Box sx={{ fontWeight: 800, fontSize: { xs: "1.02rem", md: "0.98rem" }, color: BRAND, lineHeight: 1.2 }}>{value}</Box>
          <Box sx={{ mt: 0.5, fontSize: "0.8rem", color: "text.secondary" }}>{label}</Box>
        </Box>
      ))}
    </Box>
  );
}
