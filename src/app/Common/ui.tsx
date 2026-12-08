import { Box, Typography } from "@mui/material";
import { HEADING_FONT } from "./Navbar/constants";

// The site's shared design kit (Schwer-inspired), used by the homepage and
// most other pages: colours, widths, square corners, centred uppercase
// section titles, Hiflux-blue title bands, light grey / light blue panels and
// button styles. One font (Barlow) throughout. Import from "@/app/Common/ui".

// The brand blues live in src/theme/brand.ts; re-exported here so section
// files can keep importing everything from one place.
import { BLUE, BLUE_DARK } from "@/theme/brand";
export { BLUE, BLUE_DARK };
export const GREY_BG = "#F3F5F8";
export const PANEL_BLUE = "#EAF3FB";
export const LINE = "rgba(15,40,70,0.1)";
export const RADIUS = "3px";
// Wide layout (Schwer-style breadth): sections span up to 1600 px.
export const CONTENT_MAX = 1600;

/** Root styles for a homepage section: Barlow for every element inside. */
export const sectionFont = {
  fontFamily: HEADING_FONT,
  "& .MuiTypography-root, & .MuiButtonBase-root, & .MuiInputBase-root": { fontFamily: "inherit" },
} as const;

/** Centred uppercase section title, e.g. "WHY HIFLUX UK". */
export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 }, px: 2 }}>
      <Typography
        component="h2"
        sx={{
          fontWeight: 700,
          fontSize: { xs: "1.6rem", md: "2.3rem" },
          letterSpacing: "0.08em",
          lineHeight: 1.15,
          color: "text.primary",
          textTransform: "uppercase !important",
        }}
      >
        {children}
      </Typography>
      {/* Accent: short Hiflux-blue bar with a lighter tail */}
      <Box aria-hidden sx={{ display: "flex", justifyContent: "center", gap: 0.75, mt: { xs: 1.5, md: 2 } }}>
        <Box sx={{ width: 56, height: 4, bgcolor: BLUE, borderRadius: "2px" }} />
        <Box sx={{ width: 14, height: 4, bgcolor: "#9CC9EA", borderRadius: "2px" }} />
      </Box>
      {sub && (
        <Typography sx={{ mt: 1.25, color: "text.secondary", fontSize: { xs: "1rem", md: "1.08rem" }, maxWidth: 760, mx: "auto", lineHeight: 1.6 }}>
          {sub}
        </Typography>
      )}
    </Box>
  );
}

/** Full-width Hiflux-blue band with a centred white title. */
export function TitleBand({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ bgcolor: BLUE, color: "#fff", py: { xs: 2.75, md: 3.5 }, px: 2, textAlign: "center" }}>
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2.1rem" }, lineHeight: 1.2, color: "inherit" }}>
        {children}
      </Typography>
    </Box>
  );
}

/** Square-cornered button styles. */
export const solidButtonSx = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 0.75,
  px: 2.5,
  py: 1.1,
  borderRadius: RADIUS,
  bgcolor: BLUE,
  color: "#fff",
  fontWeight: 600,
  fontSize: "0.98rem",
  textDecoration: "none",
  border: `1.5px solid ${BLUE}`,
  transition: "background-color 0.2s ease, border-color 0.2s ease",
  "&:hover": { bgcolor: BLUE_DARK, borderColor: BLUE_DARK },
} as const;

export const whiteButtonSx = {
  ...solidButtonSx,
  bgcolor: "#fff",
  color: "text.primary",
  border: `1.5px solid #fff`,
  boxShadow: "0 1px 3px rgba(15,40,70,0.08)",
  "&:hover": { bgcolor: "#fff", borderColor: BLUE, color: BLUE },
} as const;

export const outlineButtonSx = {
  ...solidButtonSx,
  bgcolor: "transparent",
  color: BLUE,
  "&:hover": { bgcolor: BLUE, color: "#fff", borderColor: BLUE },
} as const;

// The "studio" product-photo effects (backdrops, shelves, reflections) live
// in studio.tsx; re-exported here so existing imports from "ui" keep working.
export * from "./studio";
