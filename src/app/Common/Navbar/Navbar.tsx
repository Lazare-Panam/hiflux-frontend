"use client";

/**
 * The site header, shown on every page (added in src/app/layout.tsx).
 *
 * Desktop:  [Hiflux logo] [HEA | H2 Scotland]  About Products ...  [Cart] [Shop] [Quote]
 *           with the mega menu dropping down under Products / Applications.
 * Phones:   [☰]  [Hiflux logo]  [call] [cart]   — ☰ opens MobileDrawer.
 *
 * The pieces live in their own files in this folder:
 *   DesktopNavLink, MembershipBadges, DesktopActions, MobileActions,
 *   MobileDrawer, and megaMenu/ (the big dropdown).
 */
import React, { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AppBar, Toolbar, Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import { LEFT_NAV, RIGHT_NAV } from "./navData";
import MegaMenuPanel from "./megaMenu/MegaMenuPanel";
import TopBar from "./TopBar";
import DesktopNavLink from "./DesktopNavLink";
import MembershipBadges from "./MembershipBadges";
import DesktopActions from "./DesktopActions";
import MobileActions from "./MobileActions";
import MobileDrawer from "./MobileDrawer";
import { HEADER_HEIGHT } from "./constants";
import { navGap } from "./styles";
import { useCartCount, useNavColors, useScrolled } from "./hooks";

// Menu in two groups, shown side by side after the logo and badges.
const NAV_LEFT_GROUP = LEFT_NAV.slice(0, 3);
const NAV_RIGHT_GROUP = [...LEFT_NAV.slice(3), ...RIGHT_NAV];

const Navbar: React.FC = () => {
  const { INK, PAPER, LINE } = useNavColors();
  const totalItems = useCartCount();

  // --- Which menu is open -------------------------------------------------
  // openMenu: label of the desktop mega menu that is open ("Products"), or null.
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  // mobileOpen: is the phone drawer open?
  const [mobileOpen, setMobileOpen] = useState(false);
  // A short delay before closing, so moving the mouse from the link down
  // into the panel doesn't close the menu on the way.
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

  // On the homepage the bar is clear over the hero, with white text, until the
  // visitor scrolls or opens a mega menu.
  const scrolled = useScrolled();
  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !openMenu;

  const renderNavLink = (item: (typeof LEFT_NAV)[number]) => (
    <DesktopNavLink key={item.label} item={item} active={openMenu === item.label} overHero={overHero} onEnter={handleEnter} />
  );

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
              // ("order" sets the left-to-right order on desktop.)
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
            <MembershipBadges overHero={overHero} />

            {/* Left nav group (desktop) */}
            <Box sx={{ order: { lg: 3 }, ml: { lg: "auto" }, display: { xs: "none", lg: "flex" }, gap: navGap }}>
              {NAV_LEFT_GROUP.map(renderNavLink)}
            </Box>

            {/* Logo: always centred, always the blue brand version */}
            <Box
              component={Link}
              href="/"
              aria-label="Hiflux home"
              sx={{ order: { lg: 1 }, display: "flex", alignItems: "center", flexShrink: 0, justifySelf: "center" }}
            >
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
            <DesktopActions overHero={overHero} totalItems={totalItems} />

            {/* Phones: call + cart on the right */}
            <MobileActions totalItems={totalItems} />
          </Toolbar>
        </Box>

        {/* Mega menu (desktop), under the bar while a menu is open */}
        {openMenu && activeItem?.megaMenu && (
          <Box onMouseEnter={() => activeItem && handleEnter(activeItem.label)}>
            {/* keyed so each menu opens on its own first tab */}
            <MegaMenuPanel key={activeItem.label} columns={activeItem.megaMenu} onNavigate={closeMenu} />
          </Box>
        )}
      </AppBar>

      {/* Phone menu */}
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
