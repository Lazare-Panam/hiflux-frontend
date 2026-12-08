"use client";

import { Box, Typography } from "@mui/material";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { BLUE, LINE } from "@/app/Common/ui";
import Wide from "@/app/products/components/sections/Wide";
import { HERO_FACTS } from "../data";
import { CARD } from "./styles";
import { EYEBROW } from "@/app/products/components/sections/PageHero";

/**
 * The top of the About page: the HIFLUX film, the page title and the row of
 * four key figures that overlaps the next section.
 * Data: HERO_FACTS in ../data.ts.
 */

/**
 * Full-width banner: the first 27 seconds of HIFLUX's own introduction film
 * (up to the finished HIFLUX logo), muted and looping, fading into a dark blue
 * band that holds the title and breadcrumbs. The film has subtitles burned into
 * its bottom fifth, which the crop hides. The full film with sound plays in the
 * video section further down (#hiflux-film).
 */
/** Dark blue under the film; the film fades into it. */
const BAND = "#08182A";

export function AboutHero() {
  return (
    <Box component="section" sx={{ position: "relative" }}>
      <Box sx={{ bgcolor: BAND }}>
        {/* The film, shown whole down to the subtitle strip: the video box is
            125% of this area's height and pinned to the top, so the bottom
            fifth (subtitles) is cut off and the film's own titles stay central. */}
        <Box sx={{ position: "relative", overflow: "hidden", height: { xs: 260, sm: 340, md: "min(45vw, 640px)" } }}>
          <Box
            component="video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            src="https://pblol2.blob.core.windows.net/hiflux/hiflux-intro-27s.mp4"
            sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "125%", objectFit: "cover", objectPosition: "center 45%" }}
          />
          <Box aria-hidden sx={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(8,24,42,0) 68%, ${BAND} 100%)` }} />
        </Box>

        <Wide sx={{ position: "relative", mt: { xs: -3, md: -6 }, pb: { xs: 4, md: 12 } }}>
          <Box sx={{ color: "#fff" }}>
            <Typography sx={{ ...EYEBROW, color: "rgba(255,255,255,0.85)" }}>Authorised Distributor Of HIFLUX Co., Ltd.</Typography>
            <Typography component="h1" sx={{ mt: 1, fontSize: { xs: "2rem", md: "3.2rem" }, fontWeight: 700, lineHeight: 1.05 }}>
              About Hiflux UK
            </Typography>
            <Box sx={{ mt: 1.5 }}>
              <PageBreadcrumbs tone="light" items={[{ label: "About Us" }]} />
            </Box>
          </Box>
        </Wide>
      </Box>

      {/* Figures, overlapping into the next section */}
      <Wide
        sx={{
          position: { md: "absolute" },
          left: 0,
          right: 0,
          bottom: { md: -56 },
          zIndex: 2,
          pb: { xs: 3, md: 0 },
        }}
      >
        <Box
          sx={{
            ...CARD,
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
            boxShadow: "0 18px 44px rgba(0,40,90,0.12)",
            overflow: "hidden",
          }}
        >
          {HERO_FACTS.map((f, i) => (
            <Box
              key={f.label}
              sx={{
                px: { xs: 2, md: 3.5 },
                py: { xs: 2, md: 2.75 },
                borderLeft: { md: i ? `1px solid ${LINE}` : 0 },
                borderTop: { xs: i > 1 ? `1px solid ${LINE}` : 0, md: 0 },
                borderRight: {
                  xs: i % 2 === 0 ? `1px solid ${LINE}` : 0,
                  md: 0,
                },
              }}
            >
              <Box
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "1.5rem", md: "2.1rem" },
                  color: BLUE,
                  lineHeight: 1.1,
                }}
              >
                {f.value}
              </Box>
              <Box
                sx={{
                  mt: 0.5,
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                  color: "text.secondary",
                }}
              >
                {f.label}
              </Box>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}
