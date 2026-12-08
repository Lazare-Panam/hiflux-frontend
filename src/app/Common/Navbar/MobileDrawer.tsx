"use client";

/**
 * The phone menu: slides in from the right when the ☰ button is tapped.
 * Every menu item is a row; items with a mega menu (Products, Applications)
 * expand in place instead of navigating.
 */
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Typography, IconButton, Drawer, Collapse } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { LEFT_NAV, RIGHT_NAV, type NavItem } from "./navData";
import MobileProductsMenu from "./MobileProductsMenu";
import { useNavColors } from "./hooks";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileDrawer({ open, onClose }: Props) {
  const { theme, INK, RUST, PAPER, ACCENT, LINE } = useNavColors();

  // Which item is expanded (only one at a time), e.g. "Products".
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: { sx: { width: "100%", maxWidth: 360, bgcolor: PAPER } },
      }}
    >
      {/* Top: "MENU" and the close (X) button */}
      <Box
        sx={{
          p: 2.5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1px solid ${LINE}`,
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.06em",
          }}
        >
          MENU
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* The menu rows */}
      <Box sx={{ display: "flex", flexDirection: "column", px: 1.5, py: 1 }}>
        {[...LEFT_NAV, ...RIGHT_NAV].map((item: NavItem) => (
          <Box key={item.label} sx={{ borderBottom: `1px solid ${LINE}` }}>
            {/* Row: tapping toggles the dropdown (mega menu items) or goes to the page */}
            <Box
              onClick={() =>
                item.megaMenu
                  ? setMobileExpanded(
                      mobileExpanded === item.label ? null : item.label,
                    )
                  : onClose()
              }
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                py: 2,
                px: 1,
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "0.9rem",
                letterSpacing: "0.02em",
                color: INK,
              }}
            >
              {item.megaMenu ? (
                item.label
              ) : (
                <Link
                  href={item.href}
                  style={{ color: "inherit", textDecoration: "none" }}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              )}
              {item.megaMenu && (
                <ExpandMoreIcon
                  sx={{
                    fontSize: 18,
                    color: RUST,
                    transition: "transform 0.2s ease",
                    transform:
                      mobileExpanded === item.label
                        ? "rotate(180deg)"
                        : "none",
                  }}
                />
              )}
            </Box>

            {/* The dropdown under Products / Applications */}
            {item.megaMenu && (
              <Collapse in={mobileExpanded === item.label}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    pb: 2,
                    gap: 1.25,
                  }}
                >
                  {/* The parent page itself (e.g. /products), which the
                      toggle row above only expands */}
                  <Box
                    component={Link}
                    href={item.href}
                    onClick={onClose}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 1.5,
                      py: 1.1,
                      borderRadius: "6px",
                      bgcolor: "rgba(0,114,188,0.08)",
                      color: ACCENT,
                      fontWeight: 700,
                      fontSize: "0.88rem",
                      textDecoration: "none",
                    }}
                  >
                    All {item.label}
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  </Box>

                  {item.megaMenu.length > 1 ? (
                    // Products: categories that open to their types
                    <MobileProductsMenu
                      columns={item.megaMenu}
                      open={mobileExpanded === item.label}
                      onNavigate={onClose}
                    />
                  ) : (
                    // Applications: a simple list of links
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      {item.megaMenu[0].items.map((it) => (
                        <Box
                          key={it.href + it.label}
                          component={Link}
                          href={it.href}
                          onClick={onClose}
                          sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", py: 1.1, px: 1, color: INK, fontSize: "0.9rem", textDecoration: "none" }}
                        >
                          {it.label}
                          <ChevronRightIcon sx={{ fontSize: 18, color: RUST }} />
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              </Collapse>
            )}
          </Box>
        ))}
      </Box>

      {/* Bottom: HEA logo and the Shop button */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          p: 2.5,
          mt: "auto",
          borderTop: `1px solid ${LINE}`,
        }}
      >
        <Box
          component="a"
          href="/memberships/hea"
          aria-label="HEA"
          sx={{ display: "inline-flex", alignItems: "center" }}
        >
          <Image
            src="https://pblol2.blob.core.windows.net/hiflux/logos/hea-logo.png"
            alt="HEA"
            width={36}
            height={36}
            style={{ objectFit: "contain", height: 36, width: "auto" }}
          />
        </Box>
        <Box
          component={Link}
          href="/shop"
          onClick={onClose}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            textDecoration: "none",
            bgcolor: ACCENT,
            color: theme.palette.primary.contrastText,
            fontWeight: 600,
            fontSize: "0.74rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            px: 2.5,
            py: 1,
          }}
        >
          <StorefrontOutlinedIcon sx={{ fontSize: 18 }} />
          Shop
        </Box>
      </Box>
    </Drawer>
  );
}
