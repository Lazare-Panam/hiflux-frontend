"use client";

import NextLink from "next/link";
import { Box, Typography } from "@mui/material";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, LINE, PANEL_BLUE, RADIUS, solidButtonSx } from "@/app/Common/ui";
import type { CategoryEditorial } from "@/app/products/data/editorial";
import { EYEBROW } from "@/app/products/components/shared/PageHero";

/** A guide worth reading before choosing, under a category page's intro: icon, short pitch, one button. */
export default function GuideCallout({ guide }: { guide: NonNullable<CategoryEditorial["guide"]> }) {
  return (
    <Box
      component="aside"
      sx={{
        my: { xs: 3, md: 4 },
        p: { xs: 2.5, md: 3 },
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        gap: { xs: 2, md: 3 },
        bgcolor: "#fff",
        border: `1px solid ${LINE}`,
        borderLeft: `4px solid ${BLUE}`,
        borderRadius: RADIUS,
      }}
    >
      <Box aria-hidden sx={{ flexShrink: 0, width: 52, height: 52, borderRadius: "50%", bgcolor: PANEL_BLUE, color: BLUE, display: "grid", placeItems: "center" }}>
        <MenuBookOutlinedIcon />
      </Box>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ ...EYEBROW, color: BLUE }}>{guide.eyebrow}</Typography>
        <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.15rem", md: "1.3rem" }, mt: 0.5, mb: 0.75 }}>{guide.title}</Typography>
        <Typography sx={{ color: "text.secondary", fontSize: "0.95rem", lineHeight: 1.65 }}>{guide.text}</Typography>
      </Box>
      <Box component={NextLink} href={guide.cta.href} sx={{ ...solidButtonSx, flexShrink: 0, whiteSpace: { md: "nowrap" } }}>
        {guide.cta.label}
        <ArrowForwardIcon sx={{ fontSize: 18 }} />
      </Box>
    </Box>
  );
}
