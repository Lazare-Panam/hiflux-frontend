import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import type { ProductVariant } from "@/api/useProductVariants";
import { ACCESSORY_SERIES, skuOf } from "./variantData";
import { BRAND } from "./styles";

/** Fitting bodies only: the gland/collar/sleeve set to order with it. */
export default function RequiredAccessories({
  sku,
  rating,
  tube,
  accessories,
}: {
  sku: string;
  rating?: string;
  tube?: string;
  accessories: ProductVariant[];
}) {
  if (accessories.length === 0) return null;
  return (
    <Box
      sx={{
        mt: 6,
        p: { xs: 2.5, md: 3 },
        borderRadius: "12px",
        border: `1px solid ${alpha(BRAND, 0.2)}`,
        bgcolor: alpha(BRAND, 0.04),
      }}
    >
      <Typography sx={{ fontSize: "1.05rem", fontWeight: 800, mb: 0.5 }}>
        Required accessories for {sku}
      </Typography>
      <Typography sx={{ fontSize: "0.9rem", color: "text.secondary", mb: 2, textTransform: "none" }}>
        A fitting body needs a matched accessory set of the same pressure class and tube size
        ({rating}, {tube}). Order one set per connection.
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
        {accessories.map((a) => {
          const aSku = skuOf(a);
          return (
            <Link
              key={a.id}
              href={`/products/high-pressure-fittings/${ACCESSORY_SERIES}/variants/${aSku}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  px: 2,
                  py: 1.25,
                  borderRadius: "8px",
                  bgcolor: "#fff",
                  border: `1px solid ${alpha(BRAND, 0.2)}`,
                  "&:hover": { borderColor: BRAND },
                }}
              >
                <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", fontWeight: 700 }}>{a.specs["Type"]}</Typography>
                <Typography sx={{ fontFamily: "monospace", fontWeight: 700, color: BRAND }}>{aSku}</Typography>
                {a.specs["Price"] && (
                  <Typography sx={{ fontSize: "0.85rem", fontWeight: 700 }}>£{a.specs["Price"]}</Typography>
                )}
              </Box>
            </Link>
          );
        })}
      </Box>
    </Box>
  );
}
