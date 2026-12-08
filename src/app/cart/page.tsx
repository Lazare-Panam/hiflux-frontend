"use client";

/**
 * /cart: the visitor's cart (stored in the browser by useCartStore).
 * Empty → EmptyCart. Otherwise a list of CartLine rows and the OrderSummary.
 */
import Link from "next/link";
import { Box, Typography, useTheme } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBackIosNew";
import { useCartStore } from "@/store/useCartStore";
import EmptyCart from "./components/EmptyCart";
import CartLine from "./components/CartLine";
import OrderSummary from "./components/OrderSummary";
import { PAGE_BG } from "./components/cartStyles";

export default function CartPage() {
  const theme = useTheme();
  const ACCENT = theme.palette.primary.main;
  const RUST = theme.palette.text.secondary;

  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.totalItems());

  if (items.length === 0) return <EmptyCart />;

  return (
    <Box sx={{ bgcolor: PAGE_BG, minHeight: "100vh" }}>
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          px: { xs: 2, md: 4 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Box
          component={Link}
          href="/shop"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            textDecoration: "none",
            color: ACCENT,
            fontWeight: 700,
            fontSize: "0.8rem",
            mb: 3,
          }}
        >
          <ArrowBackIcon sx={{ fontSize: 12 }} />
          Continue shopping
        </Box>

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: "1.5rem", md: "1.9rem" },
            fontWeight: 800,
            mb: 4,
          }}
        >
          Your Cart{" "}
          <Typography
            component="span"
            sx={{ color: RUST, fontWeight: 500, fontSize: "1rem" }}
          >
            ({totalItems} {totalItems === 1 ? "item" : "items"})
          </Typography>
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
          }}
        >
          {/* Line items */}
          <Box
            sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}
          >
            {items.map((item) => (
              <CartLine key={item.sku} item={item} />
            ))}
          </Box>

          {/* Summary */}
          <OrderSummary />
        </Box>
      </Box>
    </Box>
  );
}
