"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AddIcon from "@mui/icons-material/Add";
import { CATEGORIES } from "../products/data/categories";
import { CONTENT_MAX, GREY_BG, RADIUS, SectionTitle, StudioImage, sectionFont, solidButtonSx, toneAt, whiteButtonSx } from "./ui";

// "Our high-pressure products" (Schwer's component cards): white square cards
// on a light grey band, product image on top, name, headline facts and a solid
// "View range" button; "Show all products" underneath.
export default function CategoryGrid() {
  // Schwer-style: first row of four, the rest revealed by "Show all products".
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? CATEGORIES : CATEGORIES.slice(0, 4);
  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff" }}>
      <SectionTitle sub="Seven categories, from 150,000 psi cone and thread to LOK fittings, gauges and thermocouples. 316 stainless steel as standard, with Hastelloy, Inconel 600/625/825, Nickel 200 and Titanium where the service requires them.">
        Our high-pressure products
      </SectionTitle>

      <Box sx={{ bgcolor: GREY_BG, py: { xs: 5, md: 7 }, px: { xs: 2, md: 4 } }}>
        <Box
          sx={{
            maxWidth: CONTENT_MAX,
            mx: "auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {visible.map((c, i) => (
            <Box
              key={c.id}
              sx={{
                // 4 per row on desktop; the last row stays centred.
                flex: { xs: "0 1 calc(50% - 8px)", sm: "0 1 calc(50% - 10px)", lg: "0 1 calc(25% - 15px)" },
                display: "flex",
                flexDirection: "column",
                bgcolor: "#fff",
                borderRadius: RADIUS,
                overflow: "hidden",
                transition: "box-shadow 0.2s ease",
                "&:hover": { boxShadow: "0 12px 28px rgba(0,83,155,0.12)" },
              }}
            >
              <Box component={Link} href={c.href} aria-label={c.label} sx={{ display: "block" }}>
                <StudioImage src={c.image} tone={toneAt(i)} height={{ xs: 140, md: 210 }} sizes="(max-width: 600px) 50vw, 25vw" />
              </Box>
              <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", px: { xs: 1.25, md: 2.5 }, pt: { xs: 1.75, md: 2.5 }, pb: { xs: 2, md: 3 } }}>
                <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.05rem", md: "1.3rem" }, lineHeight: 1.2 }}>
                  {c.label}
                </Typography>
                <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: { xs: "0.85rem", md: "0.98rem" } }}>{c.facts.join(" · ")}</Typography>
                <Box sx={{ flex: 1, minHeight: 20 }} />
                <Box component={Link} href={c.href} sx={{ ...solidButtonSx, px: { xs: 1.5, md: 2.5 }, fontSize: { xs: "0.88rem", md: "0.98rem" } }}>
                  <ChevronRightIcon sx={{ fontSize: 18, ml: -0.5 }} />
                  View range
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {!showAll && (
          <Box sx={{ textAlign: "center", mt: { xs: 4, md: 5 } }}>
            <Box component="button" type="button" onClick={() => setShowAll(true)} sx={{ ...whiteButtonSx, fontFamily: "inherit", cursor: "pointer" }}>
              <AddIcon sx={{ fontSize: 18 }} />
              Show all products
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
