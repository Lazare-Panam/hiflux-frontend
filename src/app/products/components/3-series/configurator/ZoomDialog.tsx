"use client";

import { Box, Dialog, IconButton, Typography } from "@mui/material";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";

/** Full-size image in a pop-up (the product photo, or a body type's flow pattern), with an optional caption. */
export default function ZoomDialog({
  open,
  onClose,
  image,
  alt,
  caption,
}: {
  open: boolean;
  onClose: () => void;
  image?: string;
  alt: string;
  caption?: string;
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg">
      <Box sx={{ position: "relative", p: 2, bgcolor: "#fff" }}>
        <IconButton onClick={onClose} aria-label="Close" sx={{ position: "absolute", top: 8, right: 8, bgcolor: "rgba(0,0,0,0.05)" }}>
          <CloseIcon />
        </IconButton>
        {caption && <Typography sx={{ fontWeight: 800, fontSize: "1.05rem", pr: 6, mb: 1.5 }}>{caption}</Typography>}
        {image && (
          <Image
            src={image}
            alt={alt}
            width={900}
            height={900}
            style={{ objectFit: "contain", width: "100%", height: "auto", maxHeight: "80vh" }}
          />
        )}
      </Box>
    </Dialog>
  );
}
