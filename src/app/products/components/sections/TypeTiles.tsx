"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, LINE, RADIUS, StudioGroup, toneAt3 } from "@/app/Landing/ui";

export type TypeTile = {
  label: string;
  href: string;
  image: string;
  /** Small blue tag on the photo, e.g. "Up to 150,000 psi". */
  tag?: string;
};

/**
 * A row of product-type tiles (studio photo, name, arrow), the same look as
 * the category mosaic on /products. Used in a HeroPanel as "Shop by type".
 */
export default function TypeTiles({ items }: { items: TypeTile[] }) {
  const n = items.length;
  return (
    <Box
      sx={{
        display: "grid",
        gap: { xs: 1.25, md: 1.5 },
        gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: `repeat(${Math.min(n, 6)}, 1fr)` },
      }}
    >
      {items.map((t, i) => (
        <Box
          key={t.label}
          component={Link}
          href={t.href}
          sx={{
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            border: `1px solid ${LINE}`,
            borderRadius: RADIUS,
            color: "text.primary",
            textDecoration: "none",
            transition: "box-shadow 0.2s ease, border-color 0.2s ease",
            "&:hover": { borderColor: BLUE, boxShadow: "0 10px 24px rgba(0,83,155,0.12)" },
            "&:hover .go": { transform: "translateX(3px)", color: BLUE },
            "&:hover .name": { color: BLUE },
          }}
        >
          <StudioGroup srcs={[t.image]} tone={toneAt3(i)} height={{ xs: 110, md: 120 }} tag={t.tag} sizes="(max-width: 600px) 45vw, 15vw" />
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, px: 1.5, py: 1.1, borderTop: `1px solid ${LINE}` }}>
            <Typography className="name" sx={{ fontWeight: 700, fontSize: { xs: "0.88rem", md: "0.95rem" }, lineHeight: 1.25, transition: "color 0.15s ease" }}>
              {t.label}
            </Typography>
            <ArrowForwardIcon className="go" sx={{ fontSize: 17, color: "text.secondary", flexShrink: 0, transition: "transform 0.2s ease, color 0.2s ease" }} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
