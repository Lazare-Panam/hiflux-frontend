"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";
import { BLUE, LINE, PANEL_BLUE } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import { B, CEO_QUOTE, CORE_VALUES, PROFILE } from "../data";
import { CARD, iconBox } from "./styles";
import { EYEBROW } from "@/app/products/components/sections/PageHero";

/**
 * "The Manufacturer": who HIFLUX Co., Ltd. is, with the company profile
 * table, the CEO's quote and HIFLUX's three core values.
 * Data: PROFILE, CEO_QUOTE and CORE_VALUES in ../data.ts.
 */

const VALUE_ICONS = {
  service: SupportAgentOutlinedIcon,
  quality: VerifiedOutlinedIcon,
  performance: SpeedOutlinedIcon,
} as const;

export function Manufacturer() {
  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 6, md: 10 } }}>
      <Wide>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 4, md: 7 },
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.1fr) minmax(0, 1fr)",
            },
            alignItems: "stretch",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <SectionHeader eyebrow="The Manufacturer" title="HIFLUX, The Future Of Ultra-High Pressure" />
            <Box
              sx={{
                display: "grid",
                gap: 2,
                color: "text.secondary",
                fontSize: "1.02rem",
                lineHeight: 1.8,
                mt: -1,
                mb: 4,
              }}
            >
              <Typography sx={{ fontSize: "inherit", lineHeight: "inherit" }}>
                When HIFLUX started in 2010, most high pressure design and manufacturing technology in Korea came from abroad. HIFLUX set out to build it at home, and through steady research and investment in its factory
                it now makes needle and check valves to a world-class standard.
              </Typography>
              <Typography sx={{ fontSize: "inherit", lineHeight: "inherit" }}>
                The range has grown to air operated valves, high and back pressure regulators, fittings, tubing and accessories, used in plants across many industries, and in hydrogen refuelling, where HIFLUX holds KS
                certification for its station valves.
              </Typography>
            </Box>

            {/* CEO quote */}
            <Box
              sx={{
                mt: "auto",
                position: "relative",
                p: { xs: 3, md: 3.5 },
                pl: { xs: 3, md: 9 },
                bgcolor: PANEL_BLUE,
                borderRadius: "6px",
                borderLeft: `4px solid ${BLUE}`,
              }}
            >
              <FormatQuoteRoundedIcon
                aria-hidden
                sx={{
                  display: { xs: "none", md: "block" },
                  position: "absolute",
                  left: 22,
                  top: 22,
                  fontSize: 44,
                  color: BLUE,
                  opacity: 0.35,
                }}
              />
              <Typography
                component="blockquote"
                sx={{
                  m: 0,
                  fontSize: { xs: "1.1rem", md: "1.3rem" },
                  fontWeight: 600,
                  lineHeight: 1.5,
                  color: "#0B2540",
                }}
              >
                “{CEO_QUOTE}”
              </Typography>
              <Typography sx={{ mt: 1.5, fontSize: "0.9rem", color: "text.secondary" }}>
                <Box component="strong" sx={{ color: "text.primary" }}>
                  Kim Hyeon Hyo
                </Box>
                , CEO, HIFLUX Co., Ltd.
              </Typography>
            </Box>
          </Box>

          {/* Company profile */}
          <Box
            sx={{
              ...CARD,
              overflow: "hidden",
              boxShadow: "0 14px 36px rgba(0,40,90,0.08)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                position: "relative",
                flex: { lg: 1 },
                minHeight: { xs: 0, lg: 220 },
                aspectRatio: { xs: "16 / 8", lg: "auto" },
              }}
            >
              <Image src={`${B}/feature/product-display-wide.jpg`} alt="HIFLUX valves and fittings on display" fill sizes="(max-width: 1200px) 100vw, 45vw" style={{ objectFit: "cover" }} />
            </Box>
            <Box component="dl" sx={{ m: 0, px: { xs: 2.5, md: 3.5 }, py: 1 }}>
              {PROFILE.map((r) => (
                <Box
                  key={r.label}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "180px 1fr" },
                    gap: { xs: 0.25, sm: 2 },
                    py: 1.5,
                    borderBottom: `1px solid ${LINE}`,
                    "&:last-of-type": { borderBottom: 0 },
                  }}
                >
                  <Box
                    component="dt"
                    sx={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: "text.secondary",
                    }}
                  >
                    {r.label}
                  </Box>
                  <Box component="dd" sx={{ m: 0, fontWeight: 600, fontSize: "0.98rem" }}>
                    {r.value}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Core values */}
        <Typography sx={{ ...EYEBROW, color: BLUE, mt: { xs: 6, md: 8 }, mb: 2 }}>HIFLUX Core Values</Typography>
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          }}
        >
          {CORE_VALUES.map((v, i) => {
            const Icon = VALUE_ICONS[v.key as keyof typeof VALUE_ICONS];
            return (
              <Box
                key={v.key}
                sx={{
                  ...CARD,
                  p: 3,
                  display: "flex",
                  gap: 2,
                  alignItems: "flex-start",
                  transition: "box-shadow 0.2s ease, transform 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 14px 32px rgba(0,40,90,0.10)",
                  },
                }}
              >
                <Box sx={iconBox(52)}>
                  <Icon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: "text.secondary",
                      letterSpacing: "0.1em",
                    }}
                  >
                    0{i + 1}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: "1.2rem" }}>{v.title}</Typography>
                  <Typography
                    sx={{
                      mt: 0.75,
                      color: "text.secondary",
                      fontSize: "0.93rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {v.text}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Wide>
    </Box>
  );
}
