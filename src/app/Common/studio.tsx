/**
 * "Studio" product photography effects (Schwer-style): coloured backdrops,
 * a glossy floor, contact shadows and reflections around the API's product
 * photos. Pure CSS/images around the photo; the photo files are untouched.
 *
 * Used mainly by the product sections. The basics (colours, titles,
 * buttons) are in ui.tsx, which also re-exports everything from here.
 */
import { Box } from "@mui/material";
import Image from "next/image";
import { BLUE } from "@/theme/brand";
import type { Palette } from "@/app/Landing/studioBackdropSvg";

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
 * THE STUDIO COLOUR RULE, used everywhere (category tiles, home page, cutaways, series photo):
 * colours go in this fixed order and repeat, so every colour gets an equal share and
 * two neighbours are never the same colour. Item 1 blue, 2 green, 3 warm, 4 lavender, 5 blue…
 */
export const STUDIO_ORDER: Palette[] = ["blue", "green", "warm", "lavender"];
export const paletteAt = (i: number): Palette => STUDIO_ORDER[i % STUDIO_ORDER.length];

/** The rule above as lighting setups (same colours; repeats of a colour vary the light direction). */
export const toneAt3 = (i: number): StudioTone => {
  const sets = [[1, 4, 2], [8], [0, 3], [6, 7]]; // blue, green, warm, lavender
  const set = sets[i % sets.length];
  return set[Math.floor(i / sets.length) % set.length];
};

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
  blue: { rgb: "35,65,115", reflect: "sepia(0.25) hue-rotate(175deg) saturate(1.3)" },
  lavender: { rgb: "70,60,125", reflect: "sepia(0.25) hue-rotate(205deg) saturate(1.2)" },
  green: { rgb: "45,95,60", reflect: "sepia(0.25) hue-rotate(60deg) saturate(1.1)" },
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

/** One part standing on the studio floor: contact shadow, the photo, and its fading reflection. */
export function Placed({ src, slot, sizes, tint = "warm", alt = "" }: { src: string; slot: (typeof SLOTS)[number]; sizes: string; tint?: string; alt?: string }) {
  const bottom = `calc(${slot.top} + ${slot.height})`;
  return (
    <>
      <FloorShadow left={slot.left} width={slot.width} top={bottom} tint={tint} />
      <Box sx={{ position: "absolute", left: slot.left, width: slot.width, top: slot.top, height: slot.height }}>
        <Image src={src} alt={alt} fill quality={90} sizes={sizes} style={{ objectFit: "contain", objectPosition: "center bottom", mixBlendMode: "multiply", filter: CLEAN }} />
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
  palette,
}: {
  srcs: string[];
  tone: StudioTone;
  /** Backdrop override, e.g. "warm" (the category heroes); otherwise from the tone. */
  palette?: Palette;
  height: number | Record<string, number | string> | string;
  tag?: string;
  sizes?: string;
}) {
  const pal = palette ?? PALETTE_FOR_TONE[tone] ?? "blue";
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
// Hiflux palette): one dominant colour, a soft silk fold, a light bloom and a
// glossy floor. Pre-rendered images from Landing/studioBackdropSvg.tsx; drawing the
// SVG blurs live made scrolling stutter.
export type { Palette };
// Map the tone numbers (lighting setups 0–8) onto palettes.
const PALETTE_FOR_TONE: Record<number, Palette> = { 0: "warm", 3: "warm", 5: "warm", 1: "blue", 2: "blue", 4: "blue", 6: "lavender", 7: "lavender", 8: "green" };
const HORIZONS = [58, 62, 66];

export function StudioBackdrop({ palette, horizon = 60 }: { palette: Palette; horizon?: number }) {
  const h = HORIZONS.reduce((a, b) => (Math.abs(b - horizon) < Math.abs(a - horizon) ? b : a));
  return <Box aria-hidden sx={{ position: "absolute", inset: 0, backgroundImage: `url(/studio/${palette}-${h}.webp)`, backgroundSize: "100% 100%" }} />;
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
      <StudioBackdrop palette="warm" horizon={62} />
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
              <FloorShadow left={`${r.x - 5.5}%`} width="11%" top={`${r.base}%`} tint="warm" />
              <Box sx={{ ...box, top: `${r.base - r.h}%` }}>
                <Image src={src} alt="" fill quality={90} sizes="(max-width: 600px) 40vw, 26vw" style={img} />
              </Box>
              <Box sx={{ ...box, top: `${r.base - r.h}%` }}>
                <Image src={src} alt="" fill quality={75} sizes="(max-width: 600px) 25vw, 13vw" style={{ ...img, ...REFLECT, filter: `${CLEAN} blur(1.6px) ${FLOOR_TINT.warm.reflect}` }} />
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
