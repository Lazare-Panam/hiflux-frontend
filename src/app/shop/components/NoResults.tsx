"use client";

/** Shown when no part matches the search and filters. */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { BLUE } from "@/theme/brand";
import { LINE } from "./shopData";

export default function NoResults({ query }: { query: string }) {
  return (
    <Box sx={{ bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: "10px", p: 4, textAlign: "center" }}>
      <Typography sx={{ fontWeight: 700 }}>No parts match{query ? ` “${query}”` : ""}.</Typography>
      <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: "0.9rem" }}>
        Try the <Link href="/product-index" style={{ color: BLUE, fontWeight: 600 }}>product index</Link> for every part number, or <Link href="/contact" style={{ color: BLUE, fontWeight: 600 }}>ask us</Link>.
      </Typography>
    </Box>
  );
}
