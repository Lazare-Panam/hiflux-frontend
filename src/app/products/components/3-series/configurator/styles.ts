import { LINE, RADIUS } from "@/app/Common/ui";

/** Shared look for the series configurator pieces. */
export const BRAND = "#0072BC";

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

/** Corners: cards and panels, and buttons / chips (the site's square-ish 3px). */
export const CARD_RADIUS = "8px";
export const CONTROL_RADIUS = RADIUS;

/** Part numbers and codes. */
export const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
/** Hairline borders and dividers (the site-wide one). */
export { LINE };
/** Light blue fill for table headers and switches. */
export const TINT = "#F3F8FC";

/** White card holding a section's content, as on the category pages. */
export const cardSx = { borderRadius: CARD_RADIUS, border: `1px solid ${LINE}`, bgcolor: "#fff", boxShadow: "0 8px 24px rgba(0,40,90,0.06)", overflow: "hidden" } as const;
