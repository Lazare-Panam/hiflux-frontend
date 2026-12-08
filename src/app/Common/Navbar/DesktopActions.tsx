"use client";

/** Far right of the desktop bar: Cart, the blue "Shop" button and "Request a Quote". */
import Link from "next/link";
import { Box, Badge } from "@mui/material";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { HEADING_FONT } from "./constants";
import { COMPACT_BELOW, badgeSx, pillSx } from "./styles";
import { useNavColors } from "./hooks";

type Props = {
  overHero: boolean;
  /** Number of items in the cart (0 hides the bubble). */
  totalItems: number;
};

export default function DesktopActions({ overHero, totalItems }: Props) {
  const { theme, INK, ACCENT } = useNavColors();

  return (
    <Box
      sx={{
        order: { lg: 6 },
        ml: { lg: "auto" },
        display: { xs: "none", lg: "flex" },
        alignItems: "center",
        gap: 2,
        justifySelf: "end",
      }}
    >
      {/* Cart (blue when it has items) */}
      <Box
        component={Link}
        href="/cart"
        aria-label="Cart"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          textDecoration: "none",
          color: overHero ? "#fff" : totalItems > 0 ? ACCENT : INK,
          fontFamily: HEADING_FONT,
          fontSize: "0.92rem",
          fontWeight: 600,
          transition: "color 0.15s ease",
          "&:hover": { color: overHero ? "rgba(255,255,255,0.8)" : ACCENT },
        }}
      >
        <Badge badgeContent={totalItems} color="primary" invisible={totalItems === 0} sx={badgeSx}>
          <ShoppingBagOutlinedIcon sx={{ fontSize: 22 }} />
        </Badge>
        <Box component="span" sx={{ [`@media (max-width: ${COMPACT_BELOW}px)`]: { display: "none" } }}>
          Cart
        </Box>
      </Box>

      {/* Shop: solid blue button */}
      <Box
        component={Link}
        href="/shop"
        aria-label="Shop"
        sx={{
          ...pillSx,
          bgcolor: ACCENT,
          color: theme.palette.primary.contrastText,
          border: `1.5px solid ${ACCENT}`,
          "&:hover": { bgcolor: theme.palette.primary.dark },
        }}
      >
        <StorefrontOutlinedIcon sx={{ fontSize: 18 }} />
        Shop
      </Box>

      {/* Request a Quote: outlined button */}
      <Box
        component={Link}
        href="/contact"
        sx={{
          ...pillSx,
          border: `1.5px solid ${overHero ? "rgba(255,255,255,0.85)" : ACCENT}`,
          color: overHero ? "#fff" : ACCENT,
          // Contact Us is already in the menu; drop this on smaller laptops.
          [`@media (max-width: ${COMPACT_BELOW}px)`]: { display: "none" },
          "&:hover": overHero
            ? { bgcolor: "rgba(255,255,255,0.1)" }
            : { bgcolor: ACCENT, color: theme.palette.primary.contrastText },
        }}
      >
        Request a Quote
      </Box>
    </Box>
  );
}
