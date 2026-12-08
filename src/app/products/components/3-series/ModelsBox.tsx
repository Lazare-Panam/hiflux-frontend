import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { eyebrow } from "./pageStyles";
import { modelsWord, viewModelsLabel } from "@/app/products/components/shared/modelCount";

/** "Models in this series": the count, lowest price, Request a Quote and View all models. */
export default function ModelsBox({ models, minPrice, variantsHref }: { models: number; minPrice?: number | null; variantsHref: string }) {
  return (
    <Box sx={{ bgcolor: "#f3f6fa", borderRadius: "16px", p: { xs: 2.5, md: 3 } }}>
      <Typography sx={{ ...eyebrow, fontSize: "0.7rem" }}>Models in this series</Typography>
      <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: "0.98rem", textTransform: "none" }}>
        {models > 0 && (
          <Box component="span" sx={{ color: "text.primary", fontWeight: 800, fontSize: "1.6rem", mr: 1 }}>
            {models}
          </Box>
        )}
        {models > 0 ? `${modelsWord(models)} with full specifications${minPrice ? `, prices from £${minPrice.toFixed(2)}` : ""}` : "Ask us for the models and prices in this series."}
      </Typography>
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 2.25 }}>
        <Link href="/contact" style={{ textDecoration: "none", flex: "1 1 200px" }}>
          <Box component="span" sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1, py: 1.4, borderRadius: "999px", bgcolor: "primary.main", color: "#fff", fontWeight: 700, fontSize: "0.95rem", "&:hover": { bgcolor: "primary.dark" } }}>
            Request a Quote →
          </Box>
        </Link>
        {/* Always shown: series without models yet (e.g. new LOK data)
            get a "being added" models page instead of a 404. */}
        <Link href={variantsHref} style={{ textDecoration: "none", flex: "1 1 200px" }}>
          <Box component="span" sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 1.4, borderRadius: "999px", bgcolor: "#fff", border: "1.5px solid rgba(15,40,70,0.15)", color: "text.primary", fontWeight: 700, fontSize: "0.95rem", "&:hover": { borderColor: "primary.main", color: "primary.main" } }}>
            {viewModelsLabel(models)}
          </Box>
        </Link>
      </Box>
    </Box>
  );
}
