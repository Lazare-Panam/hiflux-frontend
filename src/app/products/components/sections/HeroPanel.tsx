import { Box, Typography } from "@mui/material";
import { BLUE, RADIUS } from "@/app/Landing/ui";

/**
 * White panel that overlaps the bottom of a PageHero (e.g. "Find by pressure"
 * on /products, "Shop by type" on a category page): blue top line, soft
 * shadow, centred uppercase title and subtitle, then any content.
 */
export default function HeroPanel({
  title,
  sub,
  maxWidth = 1100,
  children,
}: {
  title: React.ReactNode;
  sub?: React.ReactNode;
  maxWidth?: number;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ maxWidth, mx: "auto", px: { xs: 2, md: 4 }, mt: { xs: -5, sm: -6, md: -7 }, position: "relative", zIndex: 2 }}>
      <Box sx={{ bgcolor: "#fff", borderRadius: RADIUS, borderTop: `3px solid ${BLUE}`, boxShadow: "0 18px 40px rgba(0,30,70,0.08)", px: { xs: 1.5, md: 4 }, pt: { xs: 2.5, md: 3 }, pb: { xs: 2.5, md: 3 } }}>
        <Typography sx={{ textAlign: "center", fontWeight: 700, fontSize: { xs: "1.1rem", md: "1.3rem" }, letterSpacing: "0.08em", textTransform: "uppercase !important" }}>
          {title}
        </Typography>
        {sub && <Typography sx={{ textAlign: "center", color: "text.secondary", fontSize: "0.95rem", mt: 0.5, mb: 3 }}>{sub}</Typography>}
        {children}
      </Box>
    </Box>
  );
}
