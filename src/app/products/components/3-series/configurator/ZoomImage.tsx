"use client";

import { useState } from "react";
import { Box } from "@mui/material";
import Image from "next/image";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { PRODUCT_STAGE } from "@/theme/brand";
import { CARD_RADIUS } from "./styles";

/**
 * The big product photo; hovering zooms in where the mouse is.
 * Its own component so the many mouse-move updates re-render only the image.
 */
export default function ZoomImage({
  src,
  alt,
  onOpen,
}: {
  src: string;
  alt: string;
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
        borderRadius: CARD_RADIUS,
        background: PRODUCT_STAGE,
        aspectRatio: "1 / 1",
        overflow: "hidden",
        cursor: "zoom-in",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 4, md: 7 },
        "&:hover .zoom-hint": { opacity: 1 },
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={500}
        height={500}
        style={{
          objectFit: "contain",
          width: "100%",
          height: "100%",
          mixBlendMode: "multiply",
          transformOrigin: origin,
          transform: hovering ? "scale(2)" : "scale(1)",
          transition: hovering ? "transform 0.08s ease-out" : "transform 0.25s ease",
        }}
      />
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
