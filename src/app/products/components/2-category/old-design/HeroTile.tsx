import Link from "next/link";
import { Box, Typography } from "@mui/material";
import type { ProductItem } from "@/api/useProductCatalog";
import { PRODUCT_STAGE } from "@/theme/brand";

/** A series photo tile on the right of the hero (the first is big, the next two stacked). */
export default function HeroTile({ product, href, big }: { product: ProductItem; href: string; big: boolean }) {
  return (
    <Link href={href} style={{ gridRow: big ? "span 2" : "auto", textDecoration: "none", display: "block", minHeight: 0 }}>
      <Box
        sx={{
          height: "100%",
          background: PRODUCT_STAGE,
          borderRadius: "16px",
          boxShadow: "0 18px 40px rgba(0,20,50,0.25)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,
          p: 2.5,
          textDecoration: "none",
          overflow: "hidden",
          transition: "transform 0.25s ease",
          "&:hover": { transform: "translateY(-4px)" },
        }}
      >
        <Box
          component="img"
          src={product.thumbnailImage}
          alt={product.name}
          sx={{ width: "100%", height: big ? 240 : 100, objectFit: "contain", mixBlendMode: "multiply" }}
        />
        <Typography sx={{ color: "text.primary", fontWeight: 800, fontSize: big ? "1rem" : "0.88rem", textAlign: "center", lineHeight: 1.3, textTransform: "none" }}>
          {product.tag ?? product.name}
        </Typography>
      </Box>
    </Link>
  );
}
