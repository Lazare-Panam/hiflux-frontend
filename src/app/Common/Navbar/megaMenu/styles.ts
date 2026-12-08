/**
 * Shared look for the desktop mega menu: colours, the small blue column
 * headings, and the two fade animations. Change a value here and every part
 * of the menu that uses it changes too.
 */
import { keyframes } from "@emotion/react";
import { BLUE } from "@/theme/brand";

/** Hiflux blue, used for active rows, icons and buttons (from src/theme/brand.ts). */
export { BLUE };

/** Thin grey divider line between columns and under headings. */
export const LINE = "rgba(0,0,0,0.1)";

/** Small blue capital heading above each column ("By Type", "Guides"...). */
export const headingSx = {
  color: "primary.main",
  fontSize: "0.72rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  pb: 1.5,
  mb: 1.5,
  borderBottom: `1px solid ${LINE}`,
} as const;

/** Plain text link in the right-hand column (applications). */
export const sideLinkSx = {
  py: 0.7,
  fontSize: "0.93rem",
  color: "text.primary",
  textDecoration: "none",
  transition: "color 0.15s ease, transform 0.15s ease",
  "&:hover": { color: BLUE, transform: "translateX(3px)" },
} as const;

/**
 * Content swap inside the panel (another tab or type): opacity only, over the
 * panel's white background, so the page behind never shows through.
 */
export const contentFade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

/** The whole panel sliding down slightly as it opens. */
export const fadeDown = keyframes`
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
`;
