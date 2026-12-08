"use client";

/** Under the results: "Can't see the part you need?" with links to the full range and a quote. */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { BLUE } from "@/theme/brand";
import { LINE } from "./shopData";

export default function CantFindPart() {
  return (
    <Box sx={{ mt: 3, p: { xs: 2, md: 2.5 }, bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: "10px", display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { sm: "center" }, justifyContent: "space-between", gap: 1.5 }}>
      <Box>
        <Typography sx={{ fontWeight: 800 }}>Can’t see the part you need?</Typography>
        <Typography sx={{ fontSize: "0.88rem", color: "text.secondary" }}>Send us the pressure, tube size and connection and we will find the matching HIFLUX part, or quote a special.</Typography>
      </Box>
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
        <Box component={Link} href="/products" sx={{ px: 2, py: 1, borderRadius: "8px", bgcolor: BLUE, color: "#fff", fontWeight: 700, fontSize: "0.88rem", textDecoration: "none", whiteSpace: "nowrap" }}>
          Browse the full range
        </Box>
        <Box component={Link} href="/contact" sx={{ px: 2, py: 1, borderRadius: "8px", border: `1.5px solid ${LINE}`, color: "text.primary", fontWeight: 700, fontSize: "0.88rem", textDecoration: "none", whiteSpace: "nowrap" }}>
          Request a Quote
        </Box>
      </Box>
    </Box>
  );
}
