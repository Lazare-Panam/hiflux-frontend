"use client";

/** Phones only: the call and cart icons on the right of the bar. */
import Link from "next/link";
import { Box, IconButton, Badge } from "@mui/material";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { badgeSx, srOnlySx } from "./styles";

export default function MobileActions({ totalItems }: { totalItems: number }) {
  return (
    <Box sx={{ display: { xs: "flex", lg: "none" }, alignItems: "center", gap: 0.25, justifySelf: "end" }}>
      <IconButton component="a" href="tel:+447369243459" aria-label="Call Hiflux" sx={{ color: "inherit" }}>
        <PhoneOutlinedIcon sx={{ fontSize: 22 }} />
      </IconButton>
      <IconButton component={Link} href="/cart" aria-label="Cart" sx={{ color: "inherit" }}>
        <Badge badgeContent={totalItems} color="primary" invisible={totalItems === 0} sx={badgeSx}>
          <ShoppingBagOutlinedIcon sx={{ fontSize: 22 }} />
        </Badge>
        {/* Visually-hidden label so the link has real anchor text for
            crawlers (icon alone reads as "symbols only" to SE Ranking);
            stays icon-only on screen. */}
        <Box component="span" sx={srOnlySx}>
          Cart
        </Box>
      </IconButton>
    </Box>
  );
}
