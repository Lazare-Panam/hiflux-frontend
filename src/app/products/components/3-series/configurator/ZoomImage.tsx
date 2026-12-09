"use client";

import { Box } from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { PRODUCT_STAGE } from "@/theme/brand";
import { Placed, STUDIO_ORDER, StudioBackdrop, type Palette } from "@/app/Common/studio";

/**
 * The big product photo, standing on a studio backdrop (shadow and reflection,
 * as on the category tiles) whose colour follows the body type and fades between
 * colours. Clicking opens it large (ZoomDialog); hovering only lifts the hint.
 */
export default function ZoomImage({ src, alt, palette, onOpen }: { src: string; alt: string; palette: Palette; onOpen: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onOpen}
      aria-label="Enlarge image"
      sx={{
        display: "block",
        width: "100%",
        p: 0,
        border: 0,
        position: "relative",
        background: PRODUCT_STAGE,
        aspectRatio: { xs: "4 / 3", md: "3 / 2" },
        overflow: "hidden",
        cursor: "zoom-in",
        "&:hover .zoom-hint": { opacity: 1 },
      }}
    >
      <Box sx={{ position: "absolute", inset: 0 }}>
        {/* Every colour is laid down once and the picked one faded in, so a new choice cross-fades */}
        {STUDIO_ORDER.map((p) => (
          <Box key={p} aria-hidden sx={{ position: "absolute", inset: 0, opacity: p === palette ? 1 : 0, transition: "opacity 0.5s ease" }}>
            <StudioBackdrop palette={p} horizon={62} />
          </Box>
        ))}
        <Placed src={src} alt={alt} slot={{ left: "6%", width: "88%", top: "5%", height: "76%" }} sizes="(max-width: 900px) 90vw, 40vw" tint={palette} />
      </Box>
      <Box
        className="zoom-hint"
        sx={{
          position: "absolute",
          bottom: 12,
          right: 12,
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          px: 1,
          py: 0.5,
          borderRadius: "6px",
          bgcolor: "rgba(0,0,0,0.55)",
          color: "#fff",
          fontSize: "0.72rem",
          fontWeight: 600,
          opacity: 0.7,
          transition: "opacity 0.2s ease",
          pointerEvents: "none",
        }}
      >
        <ZoomInIcon sx={{ fontSize: 16 }} /> Click to enlarge
      </Box>
    </Box>
  );
}
