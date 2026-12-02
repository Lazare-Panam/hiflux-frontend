import { useId } from "react";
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
  // 6 · Lavender from the top-left (Hiflux's own third colour, between the blue and the warm light)
  [
    tabletop("72%"),
    streak(120, "42%", 0.5),
    "radial-gradient(ellipse 60% 75% at 0% 0%, rgba(160,150,225,0.55) 0%, rgba(160,150,225,0) 70%)",
    "radial-gradient(ellipse 45% 45% at 100% 20%, rgba(200,194,240,0.45) 0%, rgba(200,194,240,0) 70%)",
    "linear-gradient(180deg, #ECE9F8 0%, #F7F6FC 60%, #FFFFFF 100%)",
  ],
  // 7 · Lavender left, Hiflux blue right
  [
    tabletop("70%"),
    streak(100, "45%", 0.45),
    "radial-gradient(ellipse 50% 75% at 0% 15%, rgba(160,150,225,0.5) 0%, rgba(160,150,225,0) 70%)",
    "radial-gradient(ellipse 50% 75% at 100% 15%, rgba(140,190,235,0.5) 0%, rgba(140,190,235,0) 70%)",
    "linear-gradient(180deg, #EFEDF9 0%, #FAFAFD 60%, #FFFFFF 100%)",
  ],
].map((layers) => layers.join(", "));

export type StudioTone = number;

/**
 * Pick a lighting setup by position. Steps by 2 through the six setups so
 * neighbours always differ in colour and light direction, like Schwer's tiles.
 */
// Blue, warm, blue, warm… (cool setups 1/4/2, warm setups 0/3).
/** Three-colour cycle (Hiflux palette): blue, warm, lavender, blue, warm, lavender… */
export const toneAt3 = (i: number): StudioTone => {
  const sets = [[1, 4, 2], [0, 3], [6, 7]];
  const set = sets[i % 3];
  return set[Math.floor(i / 3) % set.length];
};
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


// Where each part stands in a group: three columns that never overlap,
// the middle one slightly lower and larger (front), the sides further back.
const SLOTS = [
  { left: "3%", width: "29%", top: "12%", height: "54%" },
  { left: "68%", width: "29%", top: "10%", height: "56%" },
  { left: "34%", width: "32%", top: "16%", height: "62%" },
];
// Pushes the photos' off-white backgrounds to pure white so multiply hides them.
const CLEAN = "brightness(1.06) contrast(1.06)";
// Mirror image for floor reflections. Applied to the image itself (not a
// wrapper) so mix-blend-mode still blends with the backdrop.
// Slightly squashed (seen from above), cooler and fading fast, like a
// reflection in a glossy studio floor.
const REFLECT = {
  // Mirrored about the part's own bottom edge (the floor line), so the
  // reflection box sits exactly on top of the part's box.
  transform: "scaleY(-0.92)",
  transformOrigin: "center bottom",
  opacity: 0.5,
  maskImage: "linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 35%, rgba(0,0,0,0) 75%)",
  WebkitMaskImage: "linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 35%, rgba(0,0,0,0) 75%)",
} as const;

/**
 * Two-layer floor shadow centred at (x, y) inside a positioned parent:
 * a tight, dark contact shadow where the part touches the floor, and a
 * wider, soft ambient shadow around it. x and width are CSS lengths.
 */
// Shadow colour and reflection tint per floor colour: warm floors get warm
// brown shadows and warm reflections, cool floors cool ones.
const FLOOR_TINT: Record<string, { rgb: string; reflect: string }> = {
  warm: { rgb: "125,70,30", reflect: "sepia(0.55) saturate(1.7) hue-rotate(-8deg)" },
  warmBlue: { rgb: "125,70,30", reflect: "sepia(0.5) saturate(1.6) hue-rotate(-8deg)" },
  blue: { rgb: "35,65,115", reflect: "sepia(0.25) hue-rotate(175deg) saturate(1.3)" },
  lavender: { rgb: "70,60,125", reflect: "sepia(0.25) hue-rotate(205deg) saturate(1.2)" },
};

function FloorShadow({ left, width, top, tint = "warm" }: { left: string; width: string; top: string; tint?: string }) {
  const rgb = (FLOOR_TINT[tint] ?? FLOOR_TINT.warm).rgb;
  return (
    <>
      <Box aria-hidden sx={{ position: "absolute", left: `calc(${left} - ${width} * 0.1)`, width: `calc(${width} * 1.2)`, top: `calc(${top} - 10px)`, height: 22, borderRadius: "50%", background: `radial-gradient(ellipse at center, rgba(${rgb},0.14) 0%, rgba(${rgb},0) 70%)`, filter: "blur(6px)" }} />
      <Box aria-hidden sx={{ position: "absolute", left: `calc(${left} + ${width} * 0.12)`, width: `calc(${width} * 0.76)`, top: `calc(${top} - 4px)`, height: 8, borderRadius: "50%", background: `radial-gradient(ellipse at center, rgba(${rgb},0.34) 0%, rgba(${rgb},0) 70%)`, filter: "blur(2px)" }} />
    </>
  );
}

function Placed({ src, slot, sizes, tint = "warm" }: { src: string; slot: (typeof SLOTS)[number]; sizes: string; tint?: string }) {
  const bottom = `calc(${slot.top} + ${slot.height})`;
  return (
    <>
      <FloorShadow left={slot.left} width={slot.width} top={bottom} tint={tint} />
      <Box sx={{ position: "absolute", left: slot.left, width: slot.width, top: slot.top, height: slot.height }}>
        <Image src={src} alt="" fill quality={90} sizes={sizes} style={{ objectFit: "contain", objectPosition: "center bottom", mixBlendMode: "multiply", filter: CLEAN }} />
      </Box>
      <Box aria-hidden sx={{ position: "absolute", left: slot.left, width: slot.width, top: slot.top, height: slot.height }}>
        <Image src={src} alt="" fill sizes={sizes} style={{ objectFit: "contain", objectPosition: "center bottom", mixBlendMode: "multiply", filter: `${CLEAN} blur(1.4px) ${(FLOOR_TINT[tint] ?? FLOOR_TINT.warm).reflect}`, ...REFLECT }} />
      </Box>
    </>
  );
}

/**
 * A small "range shot": up to three product images arranged on a studio
 * backdrop (one image falls back to StudioImage's single-part layout), with
 * the engineering grid and an optional Hiflux-blue pressure tag.
 */
export function StudioGroup({
  srcs,
  tone,
  height,
  tag,
  sizes = "15vw",
}: {
  srcs: string[];
  tone: StudioTone;
  height: number | Record<string, number | string> | string;
  tag?: string;
  sizes?: string;
}) {
  const pal = PALETTE_FOR_TONE[tone] ?? "blue";
  const parts = Array.from(new Set(srcs.filter(Boolean))).slice(0, 3);
  return (
    <Box sx={{ position: "relative", height, overflow: "hidden", bgcolor: "#F7F4F1" }}>
      <StudioBackdrop palette={pal} horizon={58} />
      {parts.length === 1 ? (
        <Placed src={parts[0]} slot={{ left: "18%", width: "64%", top: "12%", height: "62%" }} sizes={sizes} tint={pal} />
      ) : (
        parts.map((src, i) => <Placed key={src} src={src} slot={parts.length === 2 ? [{ left: "6%", width: "42%", top: "16%", height: "50%" }, { left: "52%", width: "42%", top: "20%", height: "50%" }][i] : SLOTS[i]} sizes={sizes} tint={pal} />)
      )}
      {tag && (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            bgcolor: BLUE,
            color: "#fff",
            px: 1.25,
            py: 0.6,
            fontWeight: 700,
            fontSize: "0.78rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase !important",
            lineHeight: 1.2,
          }}
        >
          {tag}
        </Box>
      )}
    </Box>
  );
}

// Photographic studio backdrops (Schwer-like product photography, in the
// Hiflux palette). Drawn as blurred SVG shapes: one dominant colour, a soft
// out-of-focus silk fold behind the parts, a bright light bloom, and a glossy
// floor with a soft horizon the parts stand on.
export type Palette = "warm" | "blue" | "lavender" | "warmBlue";
const PALETTES: Record<Palette, { top: string; mid: string; left: string; right: string; silk: string }> = {
  warm: { top: "#F7D5B4", mid: "#FDF1E6", left: "#F0A869", right: "#F8D7B6", silk: "#FBE3CB" },
  blue: { top: "#C3DAF2", mid: "#F0F6FC", left: "#A9C9EC", right: "#86B2E3", silk: "#DCEAF8" },
  lavender: { top: "#D7D2F3", mid: "#F5F4FC", left: "#C3BBEF", right: "#B6C7EF", silk: "#E8E5F8" },
  warmBlue: { top: "#F1DCC8", mid: "#F9F5F2", left: "#F0A869", right: "#86B2E3", silk: "#F9E0C8" },
};
// Map the older tone numbers (0–7) onto palettes.
const PALETTE_FOR_TONE: Record<number, Palette> = { 0: "warm", 3: "warm", 5: "warm", 1: "blue", 2: "blue", 4: "blue", 6: "lavender", 7: "lavender" };

export function StudioBackdrop({ palette, horizon = 60 }: { palette: Palette; horizon?: number }) {
  const c = PALETTES[palette];
  const id = useId().replace(/:/g, "");
  const h = horizon * 10; // viewBox is 1600 x 1000
  return (
    <Box component="svg" aria-hidden viewBox="0 0 1600 1000" preserveAspectRatio="none" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.top} />
          <stop offset={horizon / 100} stopColor={c.mid} />
          <stop offset="1" stopColor={c.silk} />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.14" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.05" />
        </linearGradient>
        <filter id={`${id}b1`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="90" /></filter>
        <filter id={`${id}b2`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="45" /></filter>
        <filter id={`${id}b3`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
      </defs>
      <rect width="1600" height="1000" fill={`url(#${id}w)`} />
      {/* coloured light from both sides */}
      <ellipse cx="150" cy="120" rx="700" ry="420" fill={c.left} opacity="0.38" filter={`url(#${id}b1)`} />
      <ellipse cx="1500" cy="180" rx="620" ry="420" fill={c.right} opacity="0.32" filter={`url(#${id}b1)`} />
      {/* out-of-focus silk fold with its highlight, running diagonally behind the parts */}
      <path d={`M-200 ${h - 260} C 300 ${h - 460}, 800 ${h - 60}, 1250 ${h - 280} S 1800 ${h - 330}, 1900 ${h - 240} L 1900 ${h - 90} C 1300 ${h - 120}, 700 ${h + 40}, -200 ${h - 110} Z`} fill={c.silk} opacity="0.55" filter={`url(#${id}b2)`} />
      <path d={`M-150 ${h - 150} C 380 ${h - 330}, 860 ${h - 20}, 1300 ${h - 210} S 1700 ${h - 240}, 1800 ${h - 190}`} stroke="#FFFFFF" strokeWidth="34" fill="none" opacity="0.85" filter={`url(#${id}b3)`} />
      {/* light bloom behind the parts */}
      <ellipse cx="800" cy={h - 120} rx="680" ry="230" fill="#FFFFFF" opacity="0.75" filter={`url(#${id}b2)`} />
      {/* glossy floor with a soft horizon */}
      <rect y={h - 40} width="1600" height={1000 - h + 40} fill={`url(#${id}f)`} />
      <path d={`M-200 ${h + 60} L 1800 ${h + 420} L 1800 ${h + 520} L -200 ${h + 200} Z`} fill={c.left} opacity="0.14" filter={`url(#${id}b2)`} />
      <path d={`M100 ${h + 20} L 1500 ${h + 330} L 1500 ${h + 380} L 100 ${h + 80} Z`} fill="#FFFFFF" opacity="0.45" filter={`url(#${id}b2)`} />
    </Box>
  );
}

// Shelf slots: horizontal centre (%), baseline (% of shelf height from top), height (%).
const SHELF = [
  { x: 8, base: 78, h: 74 },
  { x: 22, base: 66, h: 50 },
  { x: 36, base: 82, h: 64 },
  { x: 50, base: 68, h: 52 },
  { x: 64, base: 82, h: 74 },
  { x: 78, base: 66, h: 52 },
  { x: 92, base: 80, h: 62 },
];

/**
 * Page-top showcase: centred content (title, text) over the studio scene,
 * with a shelf of parts underneath. Parts further back are smaller and a
 * touch softer; every part has a contact shadow and a reflection.
 */
export function StudioShowcase({ srcs, children }: { srcs: string[]; children: React.ReactNode }) {
  const parts = Array.from(new Set(srcs.filter(Boolean))).slice(0, SHELF.length);
  return (
    <Box sx={{ position: "relative", overflow: "hidden", bgcolor: "#F6F2EE" }}>
      <StudioBackdrop palette="warmBlue" horizon={62} />
      <Box sx={{ position: "relative", zIndex: 1 }}>{children}</Box>
      {/* Shelf (tablet and up) */}
      <Box aria-hidden sx={{ position: "relative", maxWidth: 1240, mx: "auto", height: { sm: 210, md: 270 }, px: 2, display: { xs: "none", sm: "block" } }}>
        {parts.map((src, i) => {
          const r = SHELF[i];
          const box = { position: "absolute", left: `${r.x - 6.5}%`, width: "13%", height: `${r.h}%` } as const;
          const img = { objectFit: "contain", objectPosition: "center bottom", mixBlendMode: "multiply", filter: CLEAN } as const;
          return (
            <Box key={src}>
              {/* contact shadow where the part meets the table */}
              <FloorShadow left={`${r.x - 5.5}%`} width="11%" top={`${r.base}%`} tint="warmBlue" />
              <Box sx={{ ...box, top: `${r.base - r.h}%` }}>
                <Image src={src} alt="" fill quality={90} sizes="(max-width: 600px) 40vw, 26vw" style={img} />
              </Box>
              <Box sx={{ ...box, top: `${r.base - r.h}%` }}>
                <Image src={src} alt="" fill quality={75} sizes="(max-width: 600px) 25vw, 13vw" style={{ ...img, ...REFLECT, filter: `${CLEAN} blur(1.6px) ${FLOOR_TINT.warmBlue.reflect}` }} />
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box aria-hidden sx={{ height: { xs: 56, sm: 120, md: 150 } }} />
      {/* soft fade into the white page, so there is no hard edge */}
      <Box aria-hidden sx={{ position: "absolute", left: 0, right: 0, bottom: 0, height: { xs: "22%", sm: "20%" }, background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 60%, #FFFFFF 100%)", pointerEvents: "none" }} />
    </Box>
  );
}
