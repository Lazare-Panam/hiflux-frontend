"use client";

import { Box, Dialog, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Placed, StudioBackdrop, type Palette } from "@/app/Common/studio";

/**
 * The product photo shown large in a pop-up, opened by clicking the photo. Same studio
 * look as on the page (backdrop in the body type's colour, shadow and reflection), just bigger.
 */
export default function ZoomDialog({
  open,
  onClose,
  image,
  alt,
  palette,
}: {
  open: boolean;
  onClose: () => void;
  image?: string;
  alt: string;
  palette: Palette;
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg" slotProps={{ paper: { sx: { m: { xs: 1.5, md: 4 }, overflow: "hidden" } } }}>
      <Box sx={{ position: "relative", width: "100%", aspectRatio: { xs: "3 / 4", md: "3 / 2" }, maxHeight: "85vh" }}>
        <StudioBackdrop palette={palette} horizon={62} />
        {image && <Placed src={image} alt={alt} slot={{ left: "4%", width: "92%", top: "5%", height: "76%" }} sizes="(max-width: 900px) 95vw, 1200px" tint={palette} />}
        <IconButton onClick={onClose} aria-label="Close" sx={{ position: "absolute", top: 12, right: 12, bgcolor: "rgba(255,255,255,0.85)", "&:hover": { bgcolor: "#fff" } }}>
          <CloseIcon />
        </IconButton>
      </Box>
    </Dialog>
  );
}
