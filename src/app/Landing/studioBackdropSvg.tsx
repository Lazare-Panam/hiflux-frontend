"use client";

import { useId } from "react";
import { Box } from "@mui/material";

// SOURCE for the studio backdrop images in /public/studio. The live site shows
// those pre-rendered images (StudioBackdrop in Common/studio.tsx), because drawing these
// large SVG blurs in the browser made scrolling stutter. To change the look,
// edit this file, then re-render the images (render each palette x horizon at
// 1200x750 and save as /public/studio/<palette>-<horizon>.webp).
// Photographic studio backdrops (Schwer-like product photography, in the
// Hiflux palette). Drawn as blurred SVG shapes: one dominant colour, a soft
// out-of-focus silk fold behind the parts, a bright light bloom, and a glossy
// floor with a soft horizon the parts stand on.
export type Palette = "warm" | "blue" | "lavender" | "green";
const PALETTES: Record<Palette, { top: string; mid: string; left: string; right: string; silk: string }> = {
  warm: { top: "#F7D5B4", mid: "#FDF1E6", left: "#F0A869", right: "#F8D7B6", silk: "#FBE3CB" },
  blue: { top: "#C3DAF2", mid: "#F0F6FC", left: "#A9C9EC", right: "#86B2E3", silk: "#DCEAF8" },
  lavender: { top: "#D7D2F3", mid: "#F5F4FC", left: "#C3BBEF", right: "#B6C7EF", silk: "#E8E5F8" },
  // Soft sage (the HEA / hydrogen green), with a cool teal light on the right
  green: { top: "#D2E6CB", mid: "#F3F9F0", left: "#B3D6A3", right: "#9FCDBE", silk: "#E2F0DB" },
};

export function StudioBackdropSvg({ palette, horizon = 60 }: { palette: Palette; horizon?: number }) {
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

