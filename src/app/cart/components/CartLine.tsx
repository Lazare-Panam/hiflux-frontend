"use client";

/** One product row in the cart: photo, name and part number, price, quantity stepper, remove button. */
import Image from "next/image";
import { Box, Typography, IconButton, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { DeleteOutlineOutlined } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { PRODUCT_STAGE } from "@/theme/brand";
import { useCartStore, type CartItem } from "@/store/useCartStore";

export default function CartLine({ item }: { item: CartItem }) {
  const theme = useTheme();
  const ACCENT = theme.palette.primary.main;
  const INK = theme.palette.text.primary;
  const RUST = theme.palette.text.secondary;
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        p: 2,
        border: `1px solid ${alpha(INK, 0.08)}`,
        borderRadius: "10px",
        bgcolor: "#fff",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: 84,
          height: 84,
          flexShrink: 0,
          background: PRODUCT_STAGE,
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <Image
          src={item.thumbnailImage}
          alt={item.name}
          fill
          style={{ objectFit: "contain", padding: 10, mixBlendMode: "multiply" }}
        />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: "0.68rem",
            fontWeight: 700,
            color: ACCENT,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          {item.name}
        </Typography>
        <Typography
          sx={{
            fontSize: "0.8rem",
            color: RUST,
            fontFamily: "monospace",
          }}
        >
          {item.sku}
        </Typography>
        <Typography
          sx={{ fontSize: "1rem", fontWeight: 800, mt: 0.5 }}
        >
          £{item.price.toFixed(2)}
        </Typography>
      </Box>

      {/* Quantity stepper */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          border: `1px solid ${alpha(INK, 0.12)}`,
          borderRadius: "8px",
        }}
      >
        <IconButton
          size="small"
          onClick={() => updateQuantity(item.sku, item.quantity - 1)}
          sx={{ borderRadius: "8px 0 0 8px" }}
        >
          <RemoveIcon sx={{ fontSize: 16 }} />
        </IconButton>
        <Typography
          sx={{
            width: 28,
            textAlign: "center",
            fontWeight: 700,
            fontSize: "0.85rem",
          }}
        >
          {item.quantity}
        </Typography>
        <IconButton
          size="small"
          onClick={() => updateQuantity(item.sku, item.quantity + 1)}
          sx={{ borderRadius: "0 8px 8px 0" }}
        >
          <AddIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>

      <IconButton
        onClick={() => removeItem(item.sku)}
        aria-label={`Remove ${item.sku}`}
        sx={{ color: RUST, "&:hover": { color: "#c62828" } }}
      >
        <DeleteOutlineOutlined sx={{ fontSize: 20 }} />
      </IconButton>
    </Box>
  );
}
