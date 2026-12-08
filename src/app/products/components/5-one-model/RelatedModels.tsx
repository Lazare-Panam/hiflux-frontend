import Image from "next/image";
import Link from "next/link";
import { Box, Divider, Grid, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { PRODUCT_STAGE } from "@/theme/brand";
import type { ProductVariant } from "@/api/useProductVariants";
import { skuOf } from "./variantData";
import { BRAND } from "./styles";

/** Up to four other models as small cards (photo, SKU, price). */
export default function RelatedModels({
  heading,
  models,
  baseHref,
  image,
}: {
  heading: string;
  models: ProductVariant[];
  /** e.g. /products/high-pressure-valves/ndl-ultra-100k/variants */
  baseHref: string;
  image: string;
}) {
  if (models.length === 0) return null;
  return (
    <Box sx={{ mt: 8 }}>
      <Divider sx={{ mb: 4 }} />
      <Typography sx={{ fontSize: "1.15rem", fontWeight: 800, mb: 3 }}>
        {heading}
      </Typography>
      <Grid container spacing={2.5}>
        {models.map((item) => {
          const itemSku = skuOf(item);
          const itemPrice = item.specs["Price"];
          return (
            <Grid size={{ xs: 6, sm: 3 }} key={item.id}>
              <Link
                href={`${baseHref}/${itemSku}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Box
                  sx={{
                    border: `1px solid ${alpha(BRAND, 0.12)}`,
                    borderRadius: "10px",
                    p: 1.5,
                    bgcolor: "#fff",
                    transition: "all 0.15s",
                    "&:hover": {
                      borderColor: BRAND,
                      boxShadow: `0 4px 16px ${alpha(BRAND, 0.12)}`,
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "1/1",
                      background: PRODUCT_STAGE,
                      borderRadius: "6px",
                    }}
                  >
                    <Image
                      src={image}
                      alt={`HIFLUX ${itemSku}`}
                      fill
                      style={{ objectFit: "contain", padding: 16, mixBlendMode: "multiply" }}
                    />
                  </Box>
                  <Typography
                    noWrap
                    sx={{ fontSize: "0.82rem", fontWeight: 700, mt: 1.25, fontFamily: "monospace" }}
                  >
                    {itemSku}
                  </Typography>
                  {itemPrice && (
                    <Typography
                      sx={{ fontSize: "0.85rem", fontWeight: 800, color: BRAND, mt: 0.25 }}
                    >
                      £{itemPrice}
                    </Typography>
                  )}
                </Box>
              </Link>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
