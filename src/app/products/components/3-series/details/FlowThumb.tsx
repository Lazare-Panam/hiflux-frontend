import { Box } from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { BRAND, LINE, TINT } from "../configurator/styles";

/** Small flow-pattern tile in a type card's photo corner; clicking it opens the drawing big. */
export default function FlowThumb({ src, name, onOpen }: { src: string; name: string; onOpen: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={`Enlarge ${name} flow pattern`}
      onClick={onOpen}
      sx={{ position: "absolute", right: 10, bottom: 10, width: 64, height: 64, p: 0.5, bgcolor: TINT, borderRadius: "6px", border: `1px solid ${LINE}`, cursor: "zoom-in", transition: "border-color 0.15s ease, box-shadow 0.15s ease", "&:hover": { borderColor: BRAND, boxShadow: "0 4px 12px rgba(0,114,188,0.2)" } }}
    >
      <Box component="img" src={src} alt="" loading="lazy" sx={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
      {/* magnifier badge, so the tile reads as clickable */}
      <Box aria-hidden sx={{ position: "absolute", top: -7, right: -7, width: 20, height: 20, borderRadius: "50%", bgcolor: BRAND, color: "#fff", display: "grid", placeItems: "center" }}>
        <ZoomInIcon sx={{ fontSize: 13 }} />
      </Box>
    </Box>
  );
}
