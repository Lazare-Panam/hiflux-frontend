"use client";

/**
 * One link in the desktop menu bar ("ABOUT US", "PRODUCTS ⌄", ...).
 * Links with a mega menu get a small arrow, and open the menu on hover.
 */
import Link from "next/link";
import { Box } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import type { NavItem } from "./navData";
import { HEADING_FONT } from "./constants";
import { useNavColors } from "./hooks";

type Props = {
  item: NavItem;
  /** Is this link's mega menu open right now? */
  active: boolean;
  /** On the homepage, over the video: white text. */
  overHero: boolean;
  /** Called on hover when the link has a mega menu. */
  onEnter: (label: string) => void;
};

export default function DesktopNavLink({ item, active, overHero, onEnter }: Props) {
  const { INK, ACCENT } = useNavColors();

  return (
    <Box onMouseEnter={() => item.megaMenu && onEnter(item.label)}>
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
        {/* Underline that grows in while the menu is open */}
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
}
