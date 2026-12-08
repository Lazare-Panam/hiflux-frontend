"use client";

/** Phones only: the categories as a row of round buttons that scrolls sideways. */
import { Box } from "@mui/material";
import { BLUE } from "@/theme/brand";
import { LABEL_SHORT, LINE, type Facet } from "./shopData";

type Props = { cats: Facet[]; cat: string; pickCat: (id: string) => void };

export default function CategoryChips({ cats, cat, pickCat }: Props) {
  return (
    <Box sx={{ display: { xs: "flex", md: "none" }, gap: 0.75, overflowX: "auto", pb: 1.5, mb: 0.5, "&::-webkit-scrollbar": { display: "none" } }}>
      {[{ id: "all", label: "All" }, ...cats].map((c) => (
        <Box key={c.id} component="button" type="button" onClick={() => pickCat(c.id)} sx={{ flexShrink: 0, px: 1.5, py: 0.7, borderRadius: "999px", border: `1px solid ${cat === c.id ? BLUE : LINE}`, bgcolor: cat === c.id ? BLUE : "#fff", color: cat === c.id ? "#fff" : "text.primary", fontFamily: "inherit", fontWeight: 700, fontSize: "0.8rem" }}>
          {c.id === "all" ? "All" : LABEL_SHORT(c.label)}
        </Box>
      ))}
    </Box>
  );
}
