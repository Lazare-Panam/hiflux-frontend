"use client";

import React, { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Drawer,
  Collapse,
  Badge,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import { LEFT_NAV, RIGHT_NAV, type NavItem } from "./navData";
import MegaMenuPanel from "./MegaMenuPanel";
import TopBar from "./TopBar";
import { HEADER_HEIGHT, HEADING_FONT } from "./constants";
import { useCartStore } from "@/store/useCartStore";

// Scroll position as an external store, so the header can switch from
// transparent (over the homepage video) to solid once the page scrolls.
const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

const srOnlySx = {
  position: "absolute",
  width: 1,
  height: 1,
  p: 0,
  m: -1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;

const badgeSx = {
  "& .MuiBadge-badge": {
    height: 18,
    minWidth: 18,
    px: 0.5,
    fontSize: "0.66rem",
    fontWeight: 700,
    border: "2px solid #fff",
    right: -2,
    top: 2,
  },
} as const;

const pillSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  textDecoration: "none",
  fontFamily: HEADING_FONT,
  fontWeight: 600,
  fontSize: "0.92rem",
  letterSpacing: "0.02em",
  px: 2.25,
  py: 0.75,
  borderRadius: "3px",
  whiteSpace: "nowrap",
  transition: "all 0.15s ease",
} as const;

const navGap = { lg: 2.5, xl: 3.5 };

// Menu in two groups, shown side by side after the logo and badges.
const NAV_LEFT_GROUP = LEFT_NAV.slice(0, 3);
const NAV_RIGHT_GROUP = [...LEFT_NAV.slice(3), ...RIGHT_NAV];

const Navbar: React.FC = () => {
  const theme = useTheme();
  const INK = theme.palette.text.primary;
  const RUST = theme.palette.text.secondary;
  const PAPER = theme.palette.background.default;
  const ACCENT = theme.palette.primary.main;
  const LINE = theme.palette.divider;

  // totalItems() reads the cart from localStorage (zustand persist), which the
  // server can't see. Show 0 until the browser has hydrated, so the first client
  // render matches the server HTML (otherwise React reports a hydration error).
  const storedItems = useCartStore((state) => state.totalItems());
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const totalItems = hydrated ? storedItems : 0;

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  const closeMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(null);
  };

  // Close the mega menu whenever the route changes (link click, back/forward).
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpenMenu(null);
  }

  const activeItem = LEFT_NAV.find((i) => i.label === openMenu);

  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 24,
    () => false,
  );
  const isHome = pathname === "/";
  // On the homepage the bar is clear over the hero, with white text, until the
  // visitor scrolls or opens a mega menu.
  const overHero = isHome && !scrolled && !openMenu;

  const renderNavLink = (item: NavItem) => {
    const active = openMenu === item.label;
    return (
      <Box key={item.label} onMouseEnter={() => item.megaMenu && handleEnter(item.label)}>
        <Box
          component={Link}
          href={item.href}
          sx={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            gap: 0.25,
            textDecoration: "none",
            color: overHero ? "#fff" : active ? ACCENT : INK,
            fontFamily: HEADING_FONT,
            fontSize: "0.92rem",
            fontWeight: 600,
            letterSpacing: "0.04em",
            // !important beats the theme's site-wide capitalize rule.
            textTransform: "uppercase !important",
            whiteSpace: "nowrap",
            py: 3,
            transition: "color 0.15s ease",
            "&:hover": { color: overHero ? "rgba(255,255,255,0.8)" : ACCENT },
          }}
        >
          {item.label}
          {item.megaMenu && (
            <KeyboardArrowDownIcon
              sx={{
                fontSize: 18,
                transition: "transform 0.2s ease",
                transform: active ? "rotate(180deg)" : "none",
              }}
            />
          )}
          <Box
            sx={{
              position: "absolute",
              bottom: 18,
              left: 0,
              width: active ? "100%" : 0,
              height: 2,
              bgcolor: overHero ? "#fff" : ACCENT,
              transition: "width 0.2s ease",
            }}
          />
        </Box>
      </Box>
    );
  };

  return (
    <>
      <TopBar />
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          height: HEADER_HEIGHT,
          justifyContent: "center",
          // Homepage: fully clear over the hero with white text, plus a soft
          // dark fade so it stays legible; solid white once scrolled.
          color: overHero ? "#fff" : INK,
          bgcolor: overHero ? "transparent" : PAPER,
          backgroundImage: overHero
            ? "linear-gradient(180deg, rgba(4,20,31,0.55) 0%, rgba(4,20,31,0) 100%)"
            : "none",
          borderBottom: `1px solid ${overHero ? "rgba(255,255,255,0.15)" : LINE}`,
          boxShadow: isHome && !overHero ? "0 2px 14px rgba(0,0,0,0.08)" : "none",
          transition: "background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease",
        }}
        onMouseLeave={handleLeave}
      >
        <Box sx={{ px: { xs: 2, md: 4 }, width: "100%", maxWidth: 1600, mx: "auto" }}>
          <Toolbar
            disableGutters
            sx={{
              height: HEADER_HEIGHT,
              // Desktop: logo + badges on the left, the menu in the middle,
              // cart/shop/quote on the right. Phones: menu | logo | icons.
              display: { xs: "grid", lg: "flex" },
              gridTemplateColumns: { xs: "1fr auto 1fr" },
              alignItems: "center",
              gap: { lg: 3, xl: 4 },
            }}
          >
            {/* Phones: menu button on the left */}
            <Box sx={{ display: { xs: "flex", lg: "none" }, justifySelf: "start" }}>
              <IconButton onClick={() => setMobileOpen(true)} aria-label="Open menu" sx={{ color: "inherit", ml: -1 }}>
                <MenuIcon sx={{ fontSize: 28 }} />
              </IconButton>
            </Box>

            {/* Membership badges (desktop), beside the logo */}
            <Box sx={{ order: { lg: 2 }, display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 1.5 }}>
              {/* One white chip: HEA (named underneath) | Hydrogen Scotland */}
              <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
                <Box
                  component="a"
                  href="/memberships/hea"
                  aria-label="Our Hydrogen Energy Association membership"
                  sx={{ display: "inline-flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}
                >
                  <Image src="https://pblol2.blob.core.windows.net/hiflux/logos/hea-logo.png" alt="Hydrogen Energy Association" width={32} height={32} style={{ objectFit: "contain", height: 32, width: "auto" }} />
                  <Box component="span" sx={{ fontFamily: HEADING_FONT, fontSize: "0.62rem", fontWeight: 800, letterSpacing: "0.08em", color: overHero ? "#fff" : "#1f2a37", lineHeight: 1, mt: 0.25, transition: "color 0.15s ease" }}>
                    HEA
                  </Box>
                </Box>
                <Box aria-hidden sx={{ width: "1px", alignSelf: "stretch", bgcolor: overHero ? "rgba(255,255,255,0.35)" : "rgba(15,40,70,0.15)" }} />
                <Box
                  component="a"
                  href="/memberships/hydrogen-scotland"
                  aria-label="Our Hydrogen Scotland membership"
                  sx={{ display: "inline-flex", alignItems: "center", [`@media (max-width: ${COMPACT_BELOW}px)`]: { display: "none" } }}
                >
                  <Image src="https://pblol2.blob.core.windows.net/hiflux/logos/hydrogen-scotland-logo.png" alt="Hydrogen Scotland member" width={80} height={42} style={{ objectFit: "contain", height: 42, width: "auto", filter: overHero ? "brightness(0) invert(1)" : "none", transition: "filter 0.15s ease" }} />
                </Box>
              </Box>
            </Box>

            {/* Left nav group (desktop) */}
            <Box sx={{ order: { lg: 3 }, ml: { lg: "auto" }, display: { xs: "none", lg: "flex" }, gap: navGap }}>
              {NAV_LEFT_GROUP.map(renderNavLink)}
            </Box>

            {/* Logo: always centred */}
            <Box
              component={Link}
              href="/"
              aria-label="Hiflux home"
              sx={{ order: { lg: 1 }, display: "flex", alignItems: "center", flexShrink: 0, justifySelf: "center" }}
            >
              {/* Hiflux logo: always the blue brand version */}
              <Image
                src="https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png"
                alt="Hiflux"
                width={138}
                height={35}
                priority
                style={{ objectFit: "contain", height: 35, width: "auto" }}
              />
            </Box>

            {/* Right nav group (desktop) */}
            <Box sx={{ order: { lg: 4 }, display: { xs: "none", lg: "flex" }, gap: navGap }}>
              {NAV_RIGHT_GROUP.map(renderNavLink)}
            </Box>

            {/* Far right: cart + Shop + Request a quote (desktop) */}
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

            {/* Phones: call + cart on the right */}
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
          </Toolbar>
        </Box>

        {/* Mega menu */}
        {openMenu && activeItem?.megaMenu && (
          <Box onMouseEnter={() => activeItem && handleEnter(activeItem.label)}>
            {/* keyed so each menu opens on its own first tab */}
            <MegaMenuPanel key={activeItem.label} columns={activeItem.megaMenu} onNavigate={closeMenu} />
          </Box>
        )}
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: { sx: { width: "100%", maxWidth: 360, bgcolor: PAPER } },
        }}
      >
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
          <IconButton onClick={() => setMobileOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", px: 1.5, py: 1 }}>
          {[...LEFT_NAV, ...RIGHT_NAV].map((item: NavItem) => (
            <Box key={item.label} sx={{ borderBottom: `1px solid ${LINE}` }}>
              <Box
                onClick={() =>
                  item.megaMenu
                    ? setMobileExpanded(
                        mobileExpanded === item.label ? null : item.label,
                      )
                    : setMobileOpen(false)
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
                    onClick={() => setMobileOpen(false)}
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
              {item.megaMenu && (
                <Collapse in={mobileExpanded === item.label}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      pb: 2,
                      pl: 2,
                      gap: 2,
                    }}
                  >
                    {/* The parent page itself (e.g. /products), which the
                        toggle row above only expands */}
                    <Box
                      component={Link}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      sx={{
                        mr: 1,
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
                    {item.megaMenu.map((col) => (
                      <Box key={col.heading}>
                        <Typography
                          component={Link}
                          href={col.href}
                          onClick={() => setMobileOpen(false)}
                          sx={{
                            fontWeight: 700,
                            fontSize: "0.68rem",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: ACCENT,
                            mb: 1,
                            display: "block",
                            textDecoration: "none",
                            "&:hover": { textDecoration: "underline" },
                          }}
                        >
                          {col.heading}
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1,
                          }}
                        >
                          {col.items.map((it) => (
                            <Box
                              key={it.label}
                              component={Link}
                              href={it.href}
                              onClick={() => setMobileOpen(false)}
                              sx={{
                                textDecoration: "none",
                                color: RUST,
                                fontSize: "0.85rem",
                                "&:hover": { color: INK },
                              }}
                            >
                              {it.label}
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Collapse>
              )}
            </Box>
          ))}
        </Box>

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
            onClick={() => setMobileOpen(false)}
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
    </>
  );
};

// Below this width the desktop bar drops the HEA and "Cart" text labels.
const COMPACT_BELOW = 1599;

export default Navbar;
