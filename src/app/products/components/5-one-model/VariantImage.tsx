import Image from "next/image";
import { Box } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { PRODUCT_STAGE } from "@/theme/brand";
import { BRAND } from "./styles";

/** The product photo, which stays in view while the page scrolls (sticky). */
export default function VariantImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Box
      sx={{
        position: "sticky",
        top: 24,
        border: `1px solid ${alpha(BRAND, 0.15)}`,
        borderRadius: "12px",
        bgcolor: "#fff",
        overflow: "hidden",
      }}
    >
      <Box sx={{ position: "relative", aspectRatio: "1/1", background: PRODUCT_STAGE }}>
        <Image src={src} alt={alt} fill style={{ objectFit: "contain", padding: 48, mixBlendMode: "multiply" }} />
      </Box>
    </Box>
  );
}
