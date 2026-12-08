"use client";

/**
 * The "Order Summary" box beside the cart: subtotal, total and the
 * "Request a Quote" button, which opens a prefilled email (see quoteEmail.ts).
 */
import { Box, Typography, Button, Divider, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useCartStore } from "@/store/useCartStore";
import { quoteEmailHref } from "./quoteEmail";

export default function OrderSummary() {
  const theme = useTheme();
  const ACCENT = theme.palette.primary.main;
  const INK = theme.palette.text.primary;
  const RUST = theme.palette.text.secondary;
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const totalItems = useCartStore((state) => state.totalItems());
  const checkoutHref = quoteEmailHref(items, totalPrice, totalItems);

  return (
    <Box
      sx={{
        width: { xs: "100%", md: 320 },
        flexShrink: 0,
        border: `1px solid ${alpha(INK, 0.08)}`,
        borderRadius: "10px",
        bgcolor: "#fff",
        p: 3,
        height: "fit-content",
        position: { md: "sticky" },
        top: { md: 24 },
      }}
    >
      <Typography sx={{ fontWeight: 800, fontSize: "1rem", mb: 2 }}>
        Order Summary
      </Typography>

      <Box
        sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
      >
        <Typography sx={{ fontSize: "0.85rem", color: RUST }}>
          Subtotal
        </Typography>
        <Typography sx={{ fontSize: "0.85rem", fontWeight: 600 }}>
          £{totalPrice.toFixed(2)}
        </Typography>
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
      >
        <Typography sx={{ fontSize: "0.85rem", color: RUST }}>
          Shipping
        </Typography>
        <Typography sx={{ fontSize: "0.85rem", color: RUST }}>
          Calculated at checkout
        </Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box
        sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}
      >
        <Typography sx={{ fontWeight: 800 }}>Total</Typography>
        <Typography
          sx={{ fontWeight: 800, fontSize: "1.2rem", color: ACCENT }}
        >
          £{totalPrice.toFixed(2)}
        </Typography>
      </Box>

      <Button
        component="a"
        href={checkoutHref}
        variant="contained"
        fullWidth
        disableElevation
        sx={{ py: 1.4, fontWeight: 700 }}
      >
        Request a Quote
      </Button>
    </Box>
  );
}
