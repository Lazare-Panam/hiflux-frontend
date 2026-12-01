"use client";

import { Box, Typography } from "@mui/material";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { CONTENT_MAX, SectionTitle, StudioImage, sectionFont } from "./ui";
import { useApiSeries, type SeriesRef } from "./useApiSeries";

// "Tubing, tools and accessories" (Schwer's "Pipe installation and
// accessories"): wide studio-image tiles with title and short description,
// no card frame. Names, descriptions and images come live from the API.
const PICKS: SeriesRef[] = [
  { category: "high-pressure-tubing", id: "tube-ultra-100k" },
  { category: "high-pressure-tubing", id: "sup-3line" },
  { category: "high-pressure-tubing", id: "tool-coning" },
  { category: "high-pressure-fittings", id: "lube-blue" },
];
const TONES = [1, 0, 4, 3]; // blue, warm, blue, warm

export default function TubingAccessories() {
  const { series, loading } = useApiSeries(PICKS);

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", py: { xs: 7, md: 10 } }}>
      <SectionTitle>Tubing, tools and accessories</SectionTitle>

      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" },
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {loading && series.length === 0
          ? Array.from({ length: 4 }).map((_, i) => <Box key={i} aria-hidden sx={{ height: 300, bgcolor: "#F3F5F8" }} />)
          : series.map((s, i) => (
              <Box
                key={s.id}
                component={Link}
                href={s.href}
                sx={{ display: "flex", flexDirection: "column", textDecoration: "none", color: "text.primary", "&:hover h3": { color: "primary.main" }, "&:hover .go": { transform: "translateX(4px)" } }}
              >
                <StudioImage src={s.image} tone={TONES[i % TONES.length]} height={{ xs: 150, md: 230 }} sizes="(max-width: 1200px) 50vw, 25vw" />
                <Box sx={{ px: { xs: 0.5, md: 1.5 }, pt: 2 }}>
                  <Typography component="h3" sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: 700, fontSize: { xs: "1.1rem", md: "1.35rem" }, lineHeight: 1.2, transition: "color 0.2s ease" }}>
                    {s.name}
                    <ArrowForwardIcon className="go" sx={{ fontSize: 18, color: "primary.main", transition: "transform 0.2s ease", display: { xs: "none", md: "inline-block" } }} />
                  </Typography>
                  <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: { xs: "0.92rem", md: "1rem" }, lineHeight: 1.5 }}>{s.description}</Typography>
                </Box>
              </Box>
            ))}
      </Box>
    </Box>
  );
}
