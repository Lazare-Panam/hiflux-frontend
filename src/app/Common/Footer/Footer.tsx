"use client";

/**
 * The site footer, shown on every page (added in src/app/layout.tsx).
 *
 *   ┌──────────────┬────────┬────────┬─────┐
 *   │ FooterBrand  │ FooterLinkColumns ... │
 *   ├──────────────┴────────┴────────┴─────┤
 *   │ FooterBottomBar (legal, copyright)   │
 *   └──────────────────────────────────────┘
 *
 * The links themselves are listed in footerData.ts.
 */
import { Box, useTheme } from "@mui/material";
import FooterBrand from "./FooterBrand";
import FooterLinkColumns from "./FooterLinkColumns";
import FooterBottomBar from "./FooterBottomBar";

export default function Footer() {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        // Same rings as the other blue sections, on the footer's darker gradient.
        background: `radial-gradient(circle at 96% 108%, transparent 0 150px, rgba(255,255,255,0.06) 151px 205px, transparent 206px), radial-gradient(circle at 8% -20%, rgba(255,255,255,0.05) 0 120px, transparent 121px), linear-gradient(135deg, ${theme.palette.primary.dark} 0%, #00539B 55%, #062940 100%)`,
        color: "rgba(255,255,255,0.7)",
      }}
    >
      <Box
        sx={{
          maxWidth: "1280px",
          mx: "auto",
          px: { xs: 3, md: 8 },
          py: { xs: 6, md: 8 },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "1.6fr repeat(3, 1fr)",
            lg: "1.4fr repeat(7, 1fr)",
          },
          rowGap: { xs: 0, sm: 5, md: 4, lg: 3 },
          columnGap: { xs: 0, sm: 4, lg: 3 },
        }}
      >
        <FooterBrand />

        <FooterLinkColumns />
      </Box>

      <FooterBottomBar />
    </Box>
  );
}
