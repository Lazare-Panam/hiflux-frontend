/**
 * Shared styles for the header bar (the desktop menu links, cart badge and
 * the Shop / Request a Quote buttons).
 */
import { HEADING_FONT } from "./constants";

/** Below this screen width the desktop bar drops the Hydrogen Scotland logo,
 *  the "Cart" text and the Request a Quote button, to save room. */
export const COMPACT_BELOW = 1599;

/** Space between the menu links (lg = laptops, xl = big screens). */
export const navGap = { lg: 2.5, xl: 3.5 };

/** Hides text on screen but keeps it for screen readers and search engines. */
export const srOnlySx = {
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

/** The little number bubble on the cart icon. */
export const badgeSx = {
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

/** Base look of the "Shop" and "Request a Quote" buttons. */
export const pillSx = {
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
