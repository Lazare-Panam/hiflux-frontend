import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { HEADING_FONT } from "../Common/Navbar/constants";

// Shared look for the redesigned homepage sections (Schwer-inspired): square
// corners, centred uppercase section titles, Hiflux-blue title bands and light
// grey / light blue panels. One font (Barlow) throughout.

export const BLUE = "#0072BC";
export const BLUE_DARK = "#00539B";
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

// Studio backdrops (Schwer-style product photography look). Each one is its
// own "lighting setup": coloured light from a different side, a soft diagonal
// light streak, and a bright glossy tabletop band the part stands on. Pure CSS
// around the API image: the image files and backend data are untouched.
//
// Layers are listed top-most first: tabletop glow, light streak, coloured
// light pools, then the base wash.
const tabletop = (y: string) =>
  `radial-gradient(ellipse 75% 22% at 50% ${y}, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0) 100%)`;
const streak = (deg: number, at: string, alpha = 0.55) =>
  `linear-gradient(${deg}deg, rgba(255,255,255,0) ${at}, rgba(255,255,255,${alpha}) calc(${at} + 6%), rgba(255,255,255,0) calc(${at} + 14%))`;

const STUDIO_BG = [
  // 0 · Warm peach from top-left, creamy floor (Schwer "Compression Fittings")
  [
    tabletop("74%"),
    streak(115, "38%"),
    "radial-gradient(ellipse 60% 70% at 8% 0%, rgba(240,150,80,0.65) 0%, rgba(240,150,80,0) 70%)",
    "radial-gradient(ellipse 50% 50% at 100% 15%, rgba(250,200,140,0.45) 0%, rgba(250,200,140,0) 70%)",
    "linear-gradient(180deg, #FBE3CC 0%, #FFF3E8 60%, #FFFFFF 100%)",
  ],
  // 1 · Sky blue from the top, deeper blue at the bottom edge (Schwer "Hoses")
  [
    tabletop("62%"),
    streak(100, "52%", 0.45),
    "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(140,190,235,0.7) 0%, rgba(140,190,235,0) 75%)",
    "linear-gradient(180deg, #DCEAF8 0%, #F4F8FD 50%, #CFE1F3 85%, #9EC3E6 100%)",
  ],
  // 2 · Pale steel blue, light from the right with a long diagonal streak (Schwer "Tubes")
  [
    tabletop("70%"),
    streak(160, "30%", 0.7),
    "radial-gradient(ellipse 55% 75% at 100% 30%, rgba(150,195,235,0.6) 0%, rgba(150,195,235,0) 70%)",
    "radial-gradient(ellipse 50% 40% at 0% 100%, rgba(185,215,240,0.5) 0%, rgba(185,215,240,0) 70%)",
    "linear-gradient(160deg, #EAF3FB 0%, #FFFFFF 55%, #E4EFF9 100%)",
  ],
  // 3 · Warm amber from the top-right, gold haze (Schwer "Assembly aids")
  [
    tabletop("72%"),
    streak(70, "45%", 0.5),
    "radial-gradient(ellipse 55% 70% at 100% 0%, rgba(245,165,85,0.6) 0%, rgba(245,165,85,0) 70%)",
    "radial-gradient(ellipse 45% 45% at 0% 20%, rgba(252,215,165,0.5) 0%, rgba(252,215,165,0) 70%)",
    "linear-gradient(180deg, #FCEBD9 0%, #FFF7EF 55%, #FFFFFF 100%)",
  ],
  // 4 · Bright cyan-blue from the left, crisp white floor (Schwer "Pipe clamps")
  [
    tabletop("76%"),
    streak(125, "55%", 0.6),
    "radial-gradient(ellipse 60% 80% at 0% 40%, rgba(110,175,230,0.6) 0%, rgba(110,175,230,0) 70%)",
    "radial-gradient(ellipse 60% 40% at 80% 0%, rgba(175,210,240,0.55) 0%, rgba(175,210,240,0) 70%)",
    "linear-gradient(180deg, #D3E6F7 0%, #F2F7FC 60%, #FFFFFF 100%)",
  ],
  // 5 · Soft peach-to-blue split: warm left, cool right (Schwer "Threaded Fittings" + "u2-Lok")
  [
    tabletop("68%"),
    streak(95, "40%", 0.4),
    "radial-gradient(ellipse 50% 70% at 0% 10%, rgba(245,170,110,0.5) 0%, rgba(245,170,110,0) 70%)",
    "radial-gradient(ellipse 50% 70% at 100% 10%, rgba(150,195,235,0.5) 0%, rgba(150,195,235,0) 70%)",
    "linear-gradient(180deg, #F6EDE6 0%, #FAFAFA 60%, #FFFFFF 100%)",
  ],
].map((layers) => layers.join(", "));

export type StudioTone = number;

/**
 * Pick a lighting setup by position. Steps by 2 through the six setups so
 * neighbours always differ in colour and light direction, like Schwer's tiles.
 */
// Blue, warm, blue, warm… (cool setups 1/4/2, warm setups 0/3).
export const toneAt = (i: number): StudioTone => (i % 2 === 0 ? [1, 4, 2][(i / 2) % 3] : [0, 3][((i - 1) / 2) % 2]);

/**
 * Product image on a studio backdrop with a soft floor glow and reflection.
 * `mix-blend-mode: multiply` lets the white backgrounds of the API product
 * images disappear into the gradient.
 */
export function StudioImage({
  src,
  tone,
  height,
  sizes = "25vw",
}: {
  src: string;
  tone: StudioTone;
  height: number | Record<string, number>;
  sizes?: string;
}) {
  return (
    <Box sx={{ position: "relative", height, overflow: "hidden", background: STUDIO_BG[tone] }}>
      {/* soft white "floor" the product stands on */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          left: "8%",
          right: "8%",
          bottom: "6%",
          height: "34%",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 100%)",
        }}
      />
      {/* product */}
      <Box sx={{ position: "absolute", left: "10%", right: "10%", top: "8%", height: "62%" }}>
        <Image src={src} alt="" fill sizes={sizes} style={{ objectFit: "contain", objectPosition: "center bottom", mixBlendMode: "multiply" }} />
      </Box>
      {/* reflection */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          left: "10%",
          right: "10%",
          // Directly under the product, mirrored. Masks transform with the
          // element, so the fade is written for the un-flipped box: solid at
          // its bottom edge (which becomes the visual top after the flip).
          top: "70%",
          height: "62%",
          transform: "scaleY(-1)",
          opacity: 0.22,
          maskImage: "linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 40%)",
          WebkitMaskImage: "linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 40%)",
        }}
      >
        <Image src={src} alt="" fill sizes={sizes} style={{ objectFit: "contain", objectPosition: "center bottom", mixBlendMode: "multiply" }} />
      </Box>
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
