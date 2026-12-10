"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { PRODUCT_STAGE } from "@/theme/brand";
import { BRAND, MONO } from "./tableStyles";
import { formatPrice } from "./tableLogic";
import { unitCaps } from "@/app/products/components/shared/unitCaps";

/** The panel that opens under a row: bigger photo, every spec, and a button. */
export default function RowDetails({
  sku,
  specs,
  price,
  thumbnailImage,
  action,
}: {
  sku: string;
  specs: Record<string, string>;
  price: number | null;
  thumbnailImage: string;
  /** Add to cart, or Request quote. */
  action: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 4,
        alignItems: "flex-start",
        flexWrap: "wrap",
        p: 3,
        bgcolor: alpha(BRAND, 0.03),
        borderLeft: `4px solid ${BRAND}`,
      }}
    >
      {thumbnailImage && (
        <Box
          sx={{
            width: 130,
            height: 130,
            flexShrink: 0,
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: "8px",
            background: PRODUCT_STAGE,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image src={thumbnailImage} alt={sku} width={110} height={110} style={{ objectFit: "contain", mixBlendMode: "multiply" }} />
        </Box>
      )}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{ fontSize: "0.82rem", fontWeight: 800, letterSpacing: "0.12em", color: BRAND, mb: 2, textTransform: "uppercase" }}
        >
          Specifications
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 4, rowGap: 2, mb: 2.5 }}>
          {Object.entries(specs).map(([k, v]) => (
            <Box key={k}>
              <Typography
                sx={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "primary.dark", mb: 0.25 }}
              >
                {k}
              </Typography>
              <Typography
                className={unitCaps(v)}
                sx={{ fontSize: "1rem", fontWeight: 700, color: "text.primary", textTransform: "none", ...(k === "SKU" && { fontFamily: MONO }) }}
              >
                {k === "Price" && price !== null ? formatPrice(price) : v}
              </Typography>
            </Box>
          ))}
        </Box>
        {action}
      </Box>
    </Box>
  );
}
