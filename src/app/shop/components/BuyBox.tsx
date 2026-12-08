"use client";

/**
 * Quantity stepper + "Add" to cart, shared by the grid and list views.
 * Items without an online price get a "Request quote" button instead.
 */
import { useState } from "react";
import Link from "next/link";
import { Box, Typography, Button, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import CheckIcon from "@mui/icons-material/Check";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import { useCartStore } from "@/store/useCartStore";
import { BLUE } from "@/theme/brand";
import { LINE, type ShopItem } from "./shopData";

export default function BuyBox({ item, compact }: { item: ShopItem; compact?: boolean }) {
  const addItem = useCartStore((state) => state.addItem);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const price = item.price;
  if (price === null) {
    return (
      <Button
        component={Link}
        href={`/contact?part=${encodeURIComponent(item.part)}`}
        variant="outlined"
        startIcon={<RequestQuoteOutlinedIcon />}
        sx={{ width: compact ? "auto" : "100%", height: 38, textTransform: "none", fontWeight: 700, borderRadius: "8px", borderColor: BLUE, color: BLUE, fontSize: "0.85rem", whiteSpace: "nowrap" }}
      >
        Request quote
      </Button>
    );
  }
  const add = () => {
    addItem({ productId: item.series, sku: item.part, name: item.seriesName, thumbnailImage: item.image, price }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  return (
    <Box sx={{ display: "flex", gap: 1, alignItems: "stretch", width: compact ? "auto" : "100%", minWidth: 0, height: 38 }}>
      <Box
        role="group"
        aria-label="Quantity"
        sx={{ display: "flex", alignItems: "center", border: `1px solid ${LINE}`, borderRadius: "8px", bgcolor: "#fff", flexShrink: 0 }}
      >
        <IconButton size="small" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))} sx={{ borderRadius: "8px", width: 30, height: "100%" }}>
          <RemoveIcon sx={{ fontSize: 15 }} />
        </IconButton>
        <Typography aria-live="polite" sx={{ minWidth: 22, textAlign: "center", fontWeight: 700, fontSize: "0.88rem" }}>{qty}</Typography>
        <IconButton size="small" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} sx={{ borderRadius: "8px", width: 30, height: "100%" }}>
          <AddIcon sx={{ fontSize: 15 }} />
        </IconButton>
      </Box>
      <Button
        variant="contained"
        onClick={add}
        aria-label={`Add ${qty} × ${item.part} to cart`}
        startIcon={added ? <CheckIcon /> : <ShoppingCartIcon />}
        sx={{
          flex: 1,
          minWidth: compact ? 92 : 0,
          px: 1.5,
          textTransform: "none",
          fontWeight: 700,
          borderRadius: "8px",
          bgcolor: added ? "#2e7d32" : BLUE,
          boxShadow: "none",
          fontSize: "0.85rem",
          whiteSpace: "nowrap",
          "&:hover": { bgcolor: added ? "#2e7d32" : "#005a94", boxShadow: "none" },
        }}
      >
        {added ? "Added" : "Add"}
      </Button>
    </Box>
  );
}
