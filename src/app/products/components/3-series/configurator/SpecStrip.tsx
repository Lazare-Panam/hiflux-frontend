import { Box } from "@mui/material";
import { BRAND, CARD_RADIUS, LINE } from "./styles";

/**
 * Key figures under the title (pressure, tube size, body, seat), styled like
 * the stat card on the category pages: big blue value, grey label below.
 */
export default function SpecStrip({ stats }: { stats: [string, string][] }) {
  if (stats.length === 0) return null;
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: `repeat(${stats.length}, auto)` }, mt: 3.5, bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS, boxShadow: "0 12px 32px rgba(0,40,90,0.08)", overflow: "hidden" }}>
      {stats.map(([label, value], i) => (
        <Box key={label} sx={{ px: { xs: 1.75, md: 2.25 }, py: { xs: 1.75, md: 2 }, borderLeft: { sm: i === 0 ? "none" : `1px solid ${LINE}` }, borderTop: { xs: i > 1 ? `1px solid ${LINE}` : "none", sm: "none" } }}>
          <Box sx={{ fontWeight: 800, fontSize: { xs: "1.02rem", md: "1.12rem" }, color: BRAND, lineHeight: 1.2, whiteSpace: { sm: "nowrap" } }}>{value}</Box>
          <Box sx={{ mt: 0.5, fontSize: "0.8rem", color: "text.secondary" }}>{label}</Box>
        </Box>
      ))}
    </Box>
  );
}
