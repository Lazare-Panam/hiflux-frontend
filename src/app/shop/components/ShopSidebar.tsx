"use client";

/**
 * Left column of /shop (desktop only): category and series filters, links
 * to the full range by category, and a "Need a quote?" box.
 */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { CATEGORIES } from "@/app/products/data/categories";
import { BLUE_DARK } from "@/theme/brand";
import { LABEL_SHORT, LINE, type Facet } from "./shopData";

type Props = {
  total: number;
  cats: Facet[];
  seriesList: Facet[];
  /** The picked category / series id, or "all". */
  cat: string;
  series: string;
  pickCat: (id: string) => void;
  pickSeries: (id: string) => void;
};

/** Style of one sidebar row; the picked one is pale blue and bold. */
const sideLink = (active: boolean) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  px: 1.25,
  py: 0.9,
  border: 0,
  borderRadius: "8px",
  bgcolor: active ? "rgba(0,114,188,0.1)" : "transparent",
  color: active ? BLUE_DARK : "text.primary",
  fontFamily: "inherit",
  fontWeight: active ? 800 : 600,
  fontSize: "0.88rem",
  textAlign: "left" as const,
  cursor: "pointer",
  textDecoration: "none",
  "&:hover": { bgcolor: "rgba(0,114,188,0.06)" },
});

export default function ShopSidebar({ total, cats, seriesList, cat, series, pickCat, pickSeries }: Props) {
  return (
    <Box component="aside" sx={{ position: { md: "sticky" }, top: { md: 110 }, display: { xs: "none", md: "grid" }, gap: 2 }}>
      <Box sx={{ bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: "10px", p: 1.5 }}>
        <Typography sx={{ px: 1.25, pb: 1, fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.1em", color: "text.secondary", textTransform: "uppercase !important" }}>Category</Typography>
        <Box component="button" type="button" onClick={() => pickCat("all")} sx={sideLink(cat === "all")}>
          <span>All categories</span>
          <Box component="span" sx={{ fontSize: "0.75rem", color: "text.secondary", fontWeight: 600 }}>{total.toLocaleString("en-GB")}</Box>
        </Box>
        {cats.map((c) => (
          <Box key={c.id} component="button" type="button" onClick={() => pickCat(c.id)} sx={sideLink(cat === c.id)}>
            <span>{LABEL_SHORT(c.label)}</span>
            <Box component="span" sx={{ fontSize: "0.75rem", color: "text.secondary", fontWeight: 600 }}>{c.count}</Box>
          </Box>
        ))}
        {seriesList.length > 1 && (
          <Box sx={{ mt: 1.5, pt: 1.5, borderTop: `1px solid ${LINE}` }}>
            <Typography sx={{ px: 1.25, pb: 1, fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.1em", color: "text.secondary", textTransform: "uppercase !important" }}>Series</Typography>
            <Box component="button" type="button" onClick={() => pickSeries("all")} sx={sideLink(series === "all")}>
              <span>All series</span>
            </Box>
            {seriesList.map((x) => (
              <Box key={x.id} component="button" type="button" onClick={() => pickSeries(x.id)} sx={sideLink(series === x.id)}>
                <span>{LABEL_SHORT(x.label)}</span>
                <Box component="span" sx={{ fontSize: "0.75rem", color: "text.secondary", fontWeight: 600 }}>{x.count}</Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
      <Box sx={{ bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: "10px", p: 1.5 }}>
        <Typography sx={{ px: 1.25, pb: 1, fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.1em", color: "text.secondary", textTransform: "uppercase !important" }}>Full range by category</Typography>
        {CATEGORIES.map((c) => (
          <Box key={c.id} component={Link} href={c.href} sx={sideLink(false)}>
            <span>{c.label}</span>
            <Box component="span" sx={{ color: "text.secondary" }}>›</Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ bgcolor: BLUE_DARK, color: "#fff", borderRadius: "10px", p: 2 }}>
        <Typography sx={{ fontWeight: 800 }}>Need a quote?</Typography>
        <Typography sx={{ mt: 0.5, fontSize: "0.82rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.5 }}>Send a part list or BOM and we reply within one working day.</Typography>
        <Box component={Link} href="/contact" sx={{ mt: 1.5, display: "block", textAlign: "center", py: 0.9, borderRadius: "8px", bgcolor: "#fff", color: BLUE_DARK, fontWeight: 700, fontSize: "0.85rem", textDecoration: "none" }}>
          Request a Quote
        </Box>
      </Box>
    </Box>
  );
}
