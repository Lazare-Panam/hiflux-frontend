"use client";

import { useState } from "react";
import { Box } from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { PRODUCT_STAGE } from "@/theme/brand";
import { Placed, STUDIO_ORDER, StudioBackdrop, type Palette } from "@/app/Common/studio";

/**
 * The big product photo on a studio backdrop whose colour follows the
 * visitor's choices (it fades between colours); hovering zooms in where the mouse is.
 * Its own component so the many mouse-move updates re-render only the image.
 */
export default function ZoomImage({
  src,
  alt,
  palette,
  onOpen,
}: {
  src: string;
  alt: string;
  palette: Palette;
  onOpen: () => void;
}) {
  const [hovering, setHovering] = useState(false);
  const [origin, setOrigin] = useState("center");

  // Zoom towards the mouse: its position inside the photo, in percent.
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <Box
      onClick={onOpen}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onMouseMove={onMove}
      role="button"
      aria-label="Zoom image"
      sx={{
        position: "relative",
        background: PRODUCT_STAGE,
        aspectRatio: { xs: "4 / 3", md: "2 / 1" },
        overflow: "hidden",
        cursor: "zoom-in",
        "&:hover .zoom-hint": { opacity: 1 },
      }}
    >
      {/* The part stands on the studio floor (shadow and reflection, as on the category tiles). The whole
          scene zooms, backdrop included: the photo's white blends away only against a backdrop in the same layer. */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          transformOrigin: origin,
          transform: hovering ? "scale(2)" : "scale(1)",
          transition: hovering ? "transform 0.08s ease-out" : "transform 0.25s ease",
        }}
      >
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
        <ZoomInIcon sx={{ fontSize: 16 }} /> Hover to zoom
      </Box>
    </Box>
  );
}
