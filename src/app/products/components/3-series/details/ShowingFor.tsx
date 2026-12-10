import { Box } from "@mui/material";
import TuneIcon from "@mui/icons-material/Tune";
import { BRAND, LINE } from "../configurator/styles";
import { unitCaps } from "./dimensionsLogic";

/**
 * "Showing: Straight · 20,000 psi" above a tab's drawing. The choices are made
 * only in the configurator on the left; this line says which model the tab is
 * showing and links back there to change it.
 */
export default function ShowingFor({ values }: { values: string[] }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, pb: 2, mb: 2.5, borderBottom: `1px solid ${LINE}` }}>
      <Box component="span" sx={{ fontSize: "0.8rem", fontWeight: 700, color: "text.secondary" }}>Showing</Box>
      {values.map((v) => (
        <Box key={v} component="span" className={unitCaps(v)} sx={{ px: 1.25, py: 0.35, borderRadius: "999px", bgcolor: "rgba(0,114,188,0.08)", color: BRAND, fontWeight: 700, fontSize: "0.84rem" }}>
          {v}
        </Box>
      ))}
      <Box component="a" href="#configure" sx={{ ml: "auto", display: "inline-flex", alignItems: "center", gap: 0.5, color: BRAND, fontWeight: 700, fontSize: "0.82rem", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
        <TuneIcon sx={{ fontSize: 16 }} /> Change In Configurator
      </Box>
    </Box>
  );
}
