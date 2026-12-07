import { Box, Typography } from "@mui/material";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { BLUE, CONTENT_MAX, StudioShowcase } from "@/app/Landing/ui";

export const EYEBROW = { letterSpacing: "0.18em", fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase !important" } as const;

/**
 * Page-top banner of the product pages (/products, category pages): the light
 * studio scene with a shelf of parts, breadcrumbs, a centred eyebrow, the h1,
 * the blue accent bar and a short intro. Put a HeroPanel straight after it to
 * overlap the bottom of the scene.
 */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  text,
  shelf,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  /** Product photos for the shelf (up to seven). */
  shelf: string[];
}) {
  return (
    <StudioShowcase srcs={shelf}>
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 2.5, md: 3 } }}>
        <PageBreadcrumbs tone="dark" items={crumbs} />
        <Box sx={{ textAlign: "center", maxWidth: 820, mx: "auto", mt: 2 }}>
          <Typography sx={{ ...EYEBROW, color: BLUE }}>{eyebrow}</Typography>
          <Typography component="h1" sx={{ mt: 1, fontSize: { xs: "2.1rem", md: "3.3rem" }, fontWeight: 700, lineHeight: 1.05 }}>
            {title}
          </Typography>
          <Box aria-hidden sx={{ display: "flex", justifyContent: "center", gap: 0.75, mt: 2 }}>
            <Box sx={{ width: 56, height: 4, bgcolor: BLUE, borderRadius: "2px" }} />
            <Box sx={{ width: 14, height: 4, bgcolor: "#B3ACE6", borderRadius: "2px" }} />
          </Box>
          {text && (
            <Typography sx={{ color: "text.primary", opacity: 0.78, fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.65, mt: 2 }}>
              {text}
            </Typography>
          )}
        </Box>
      </Box>
    </StudioShowcase>
  );
}
