"use client";

/** What /cart shows when nothing has been added yet (and what crawlers see). */
import Link from "next/link";
import { Box, Typography, Button, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { PAGE_BG } from "./cartStyles";

export default function EmptyCart() {
  const theme = useTheme();
  const INK = theme.palette.text.primary;
  const RUST = theme.palette.text.secondary;

  return (
    <Box sx={{ bgcolor: PAGE_BG, minHeight: "100vh" }}>
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 3,
          py: 10,
        }}
      >
        <ShoppingBagOutlinedIcon
          sx={{ fontSize: 56, color: alpha(INK, 0.2), mb: 2 }}
        />
        {/* The empty cart is what crawlers see, so it needs the page's H1. */}
        <Typography component="h1" sx={{ fontWeight: 700, fontSize: "1.1rem", mb: 1 }}>
          Your cart is empty
        </Typography>
        <Typography sx={{ color: RUST, fontSize: "0.9rem", mb: 3 }}>
          Browse the shop to find valves, fittings, and accessories.
        </Typography>
        <Button
          component={Link}
          href="/shop"
          variant="contained"
          disableElevation
          sx={{ px: 3, py: 1.2, fontWeight: 600 }}
        >
          Go to shop
        </Button>
      </Box>
    </Box>
  );
}
