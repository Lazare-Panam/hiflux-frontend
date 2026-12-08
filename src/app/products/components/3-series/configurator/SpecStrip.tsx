import { Box, Typography } from "@mui/material";

/** Row of boxes under the title: Pressure, Tube size, Body, Seat. */
export default function SpecStrip({ stats }: { stats: [string, string][] }) {
  if (stats.length === 0) return null;
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: `repeat(${stats.length}, 1fr)` }, mt: 3.5, border: "1px solid rgba(0,0,0,0.09)", borderRadius: "16px", overflow: "hidden" }}>
      {stats.map(([k, v], i) => (
        <Box key={k} sx={{ px: 2, py: 1.75, borderLeft: { sm: i === 0 ? "none" : "1px solid rgba(0,0,0,0.09)" }, borderTop: { xs: i > 1 ? "1px solid rgba(0,0,0,0.09)" : "none", sm: "none" } }}>
          <Typography sx={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "text.secondary" }}>{k}</Typography>
          <Typography sx={{ fontWeight: 800, fontSize: "0.98rem", mt: 0.25 }}>{v}</Typography>
        </Box>
      ))}
    </Box>
  );
}
