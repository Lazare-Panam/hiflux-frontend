"use client";

/** One part in the grid view: photo, part number, name, specs, price and BuyBox. */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { BLUE_DARK } from "@/theme/brand";
import { LINE, fmtPrice, hrefOf, specLine, type ShopItem } from "./shopData";
import BuyBox from "./BuyBox";

export default function GridCard({ item }: { item: ShopItem }) {
  const href = hrefOf(item);
  return (
    <Box
      sx={{
        bgcolor: "#fff",
        border: `1px solid ${LINE}`,
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minWidth: 0,
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        "&:hover": { borderColor: "rgba(0,114,188,0.45)", boxShadow: "0 10px 26px rgba(0,83,155,0.1)" },
      }}
    >
      <Link href={href} style={{ display: "block", position: "relative" }}>
        <Box sx={{ position: "relative", height: { xs: 120, sm: 170 }, borderBottom: `1px solid ${LINE}` }}>
          <Box component="img" src={item.image} alt={`${item.seriesName} ${item.part}`} loading="lazy" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", p: { xs: 1.5, sm: 2.5 } }} />
        </Box>
      </Link>
      <Box sx={{ p: { xs: 1.25, sm: 1.75 }, display: "flex", flexDirection: "column", gap: 0.75, flex: 1, pb: 1.25 }}>
        <Link href={href} style={{ textDecoration: "none" }}>
          <Typography sx={{ fontFamily: "monospace", fontWeight: 800, fontSize: { xs: "0.85rem", sm: "0.95rem" }, color: BLUE_DARK, wordBreak: "break-all", "&:hover": { textDecoration: "underline" } }}>{item.part}</Typography>
        </Link>
        <Typography sx={{ fontSize: { xs: "0.78rem", sm: "0.85rem" }, color: "text.primary", lineHeight: 1.35, minHeight: "2.7em", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {item.seriesName}
        </Typography>
        <Typography sx={{ fontSize: { xs: "0.72rem", sm: "0.78rem" }, color: "text.secondary", lineHeight: 1.5 }}>{specLine(item)}</Typography>
      </Box>
      <Box sx={{ mt: "auto", px: { xs: 1.25, sm: 1.75 }, pt: 1.25, pb: { xs: 1.25, sm: 1.5 }, borderTop: `1px solid ${LINE}`, bgcolor: "#f7fafd", borderRadius: "0 0 10px 10px" }}>
        <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 1, mb: 1 }}>
          <Typography sx={{ fontWeight: 800, fontSize: item.price === null ? { xs: "0.88rem", sm: "0.95rem" } : { xs: "1.05rem", sm: "1.2rem" }, color: "text.primary", lineHeight: 1.2 }}>
            {item.price === null ? "Price on request" : fmtPrice(item.price)}
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary", whiteSpace: "nowrap" }}>{item.price === null ? "with lead time" : "per unit"}</Typography>
        </Box>
        <BuyBox item={item} />
      </Box>
    </Box>
  );
}
