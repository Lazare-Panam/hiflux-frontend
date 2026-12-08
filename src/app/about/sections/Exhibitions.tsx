"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { BLUE, GREY_BG } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import { EXPOS, EXPO_PHOTOS } from "../data";

/**
 * "Meet HIFLUX At Industry Shows": photos from HIFLUX's stands and the
 * list of shows they attend.
 * Data: EXPO_PHOTOS and EXPOS in ../data.ts.
 */

export function Exhibitions() {
  return (
    <Box component="section" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader eyebrow="On The Road" title="Meet HIFLUX At Industry Shows" sub="HIFLUX exhibits every year in Korea and abroad, from hydrogen and nano-tech shows to valve conferences." />
        <Box
          sx={{
            display: "grid",
            gap: 1.5,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "2fr 1fr 1fr",
            },
            gridAutoRows: { xs: 220, md: 240 },
          }}
        >
          {EXPO_PHOTOS.map((p, i) => (
            <Box
              key={p.src}
              sx={{
                position: "relative",
                borderRadius: "6px",
                overflow: "hidden",
                bgcolor: "#dfe6ee",
                gridRow: { lg: i === 0 ? "span 2" : undefined },
                gridColumn: {
                  sm: i === 0 ? "span 2" : undefined,
                  lg: i === 3 ? "span 2" : i === 0 ? "auto" : undefined,
                },
                "& img": { transition: "transform 0.5s ease" },
                "&:hover img": { transform: "scale(1.04)" },
              }}
            >
              <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(max-width: 1200px) 100vw, 50vw" : "(max-width: 600px) 100vw, 25vw"} style={{ objectFit: "cover", objectPosition: "center 30%" }} />
            </Box>
          ))}
        </Box>
        <Box
          sx={{
            mt: 3,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            columnGap: 1.5,
            rowGap: 0.5,
          }}
        >
          <Typography
            component="span"
            sx={{
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: "text.secondary",
              mr: 0.5,
            }}
          >
            Shows Include
          </Typography>
          {EXPOS.map((e, i) => (
            <Box component="span" key={e} sx={{ fontSize: "0.92rem", fontWeight: 600, color: "#0B2540" }}>
              {e}
              {i < EXPOS.length - 1 && (
                <Box component="span" aria-hidden sx={{ ml: 1.5, color: BLUE, opacity: 0.5 }}>
                  ·
                </Box>
              )}
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}
