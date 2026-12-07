"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, LINE, RADIUS } from "@/app/Landing/ui";

export type TypeIndexItem = {
  label: string;
  href: string;
  /** What the type is for, in one line. */
  tagline?: string;
  /** Short facts under the name, e.g. ["Up To 100,000 Psi", "2 Series"]. */
  meta: string[];
};

/**
 * Numbered, text-only list of a category's product types: big number, name,
 * purpose, facts and an arrow. No photos on purpose: the series cards below
 * already show each product, and a section never repeats another's pictures.
 */
export default function TypeIndex({ items }: { items: TypeIndexItem[] }) {
  return (
    <Box
      component="ol"
      sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: { xs: 1.25, md: 2 }, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" } }}
    >
      {items.map((t, i) => (
        <Box component="li" key={t.label}>
          <Box
            component={Link}
            href={t.href}
            sx={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: 2,
              height: "100%",
              px: { xs: 2, md: 2.5 },
              py: { xs: 2, md: 2.5 },
              bgcolor: "#fff",
              border: `1px solid ${LINE}`,
              borderRadius: RADIUS,
              color: "text.primary",
              textDecoration: "none",
              overflow: "hidden",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              "&::before": { content: '""', position: "absolute", left: 0, top: 0, bottom: 0, width: 3, bgcolor: BLUE, transform: "scaleY(0)", transition: "transform 0.2s ease" },
              "&:hover": { borderColor: "rgba(0,114,188,0.45)", boxShadow: "0 10px 26px rgba(0,60,120,0.10)" },
              "&:hover::before": { transform: "scaleY(1)" },
              "&:hover .go": { transform: "translateX(3px)", color: BLUE },
              "&:hover .name": { color: BLUE },
              "&:hover .num": { color: BLUE },
            }}
          >
            <Typography aria-hidden className="num" sx={{ fontSize: { xs: "2rem", md: "2.4rem" }, fontWeight: 800, lineHeight: 1, color: "rgba(0,114,188,0.22)", minWidth: { xs: 44, md: 54 }, transition: "color 0.2s ease" }}>
              {String(i + 1).padStart(2, "0")}
            </Typography>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography className="name" sx={{ fontWeight: 700, fontSize: { xs: "1.02rem", md: "1.1rem" }, lineHeight: 1.25, transition: "color 0.15s ease" }}>
                {t.label}
              </Typography>
              {t.tagline && <Typography sx={{ mt: 0.3, fontSize: "0.88rem", fontWeight: 600, color: BLUE, lineHeight: 1.35 }}>{t.tagline}</Typography>}
              {t.meta.length > 0 && <Typography sx={{ mt: 0.4, fontSize: "0.85rem", color: "text.secondary" }}>{t.meta.join(" · ")}</Typography>}
            </Box>
            <ArrowForwardIcon className="go" sx={{ fontSize: 20, color: "text.secondary", flexShrink: 0, transition: "transform 0.2s ease, color 0.2s ease" }} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
