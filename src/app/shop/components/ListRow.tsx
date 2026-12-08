"use client";

/** One part in the list view: photo, part number and name, spec table, price and BuyBox. */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { BLUE_DARK } from "@/theme/brand";
import { LINE, fmtPrice, hrefOf, specLine, tidySpec, type ShopItem } from "./shopData";
import BuyBox from "./BuyBox";

export default function ListRow({ item }: { item: ShopItem }) {
  const href = hrefOf(item);
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "72px 1fr", md: "88px 1.3fr 1.5fr auto" }, gap: { xs: 1.5, md: 2.5 }, alignItems: "center", p: 1.5, bgcolor: "#fff", borderBottom: `1px solid ${LINE}`, "&:hover": { bgcolor: "#f8fbfe" } }}>
      <Link href={href} style={{ display: "block" }}>
        <Box component="img" src={item.image} alt={item.part} loading="lazy" sx={{ width: "100%", height: { xs: 64, md: 72 }, objectFit: "contain", border: `1px solid ${LINE}`, borderRadius: "8px", p: 0.75, bgcolor: "#fff" }} />
      </Link>
      <Box sx={{ minWidth: 0 }}>
        <Link href={href} style={{ textDecoration: "none" }}>
          <Typography sx={{ fontFamily: "monospace", fontWeight: 800, color: BLUE_DARK, "&:hover": { textDecoration: "underline" } }}>
            {item.part}
          </Typography>
        </Link>
        <Typography sx={{ fontSize: "0.85rem", color: "text.primary" }}>{item.seriesName}</Typography>
        <Typography sx={{ display: { md: "none" }, mt: 0.5, fontSize: "0.75rem", color: "text.secondary" }}>
          {specLine(item, 6)}
        </Typography>
        <Box sx={{ mt: 1, display: { xs: "flex", md: "none" }, alignItems: "center", gap: 1.5 }}>
          <Typography sx={{ fontWeight: 800 }}>{item.price === null ? "On request" : fmtPrice(item.price)}</Typography>
          <BuyBox item={item} compact />
        </Box>
      </Box>
      <Box component="dl" sx={{ display: { xs: "none", md: "grid" }, gridTemplateColumns: "auto 1fr", columnGap: 1.5, rowGap: 0.25, m: 0, fontSize: "0.8rem" }}>
        {item.specs.slice(0, 5).map(([k, v]) => (
          <Box key={k} sx={{ display: "contents" }}>
            <Box component="dt" sx={{ color: "text.secondary" }}>{k}</Box>
            <Box component="dd" sx={{ m: 0, fontWeight: 700 }}>{tidySpec(v)}</Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ display: { xs: "none", md: "flex" }, flexDirection: "column", alignItems: "flex-end", gap: 1, minWidth: 210 }}>
        <Typography sx={{ fontWeight: 800, fontSize: item.price === null ? "0.95rem" : "1.15rem" }}>{item.price === null ? "Price on request" : fmtPrice(item.price)}</Typography>
        <BuyBox item={item} />
      </Box>
    </Box>
  );
}
