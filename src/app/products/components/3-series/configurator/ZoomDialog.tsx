"use client";

import { Box, Dialog, IconButton } from "@mui/material";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";

/** Full-size photo in a pop-up, opened by clicking the product photo. */
export default function ZoomDialog({
  open,
  onClose,
  image,
  alt,
}: {
  open: boolean;
  onClose: () => void;
  image?: string;
  alt: string;
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg">
      <Box sx={{ position: "relative", p: 2, bgcolor: "#fff" }}>
        <IconButton onClick={onClose} aria-label="Close" sx={{ position: "absolute", top: 8, right: 8, bgcolor: "rgba(0,0,0,0.05)" }}>
          <CloseIcon />
        </IconButton>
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
