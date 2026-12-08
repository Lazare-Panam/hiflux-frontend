/** Shared look for the series configurator pieces. */
export const BRAND = "#0072BC";
/** Widest the page content gets. */
export const MAXW = 1280;

/** Datasheet / CAD / certificate links under the result box. */
export const docLinkSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  fontSize: "0.88rem",
  fontWeight: 700,
  color: "text.primary",
  textDecoration: "none",
  "& svg": { color: BRAND },
  "&:hover": { color: BRAND },
} as const;
