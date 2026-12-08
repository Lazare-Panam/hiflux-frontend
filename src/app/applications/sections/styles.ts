// Text styles shared by several Applications sections.

/** Small, spaced-out capitals above a heading ("WATCH BEFORE YOU SPECIFY"). */
export const EYEBROW = {
  letterSpacing: "0.18em",
  fontSize: "0.72rem",
  fontWeight: 800,
  textTransform: "uppercase !important",
} as const;

/** Centred capitals used for the big section headings on this page. */
export const CAPS_HEADING = {
  textAlign: "center",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase !important",
  fontSize: { xs: "1.25rem", md: "1.7rem" },
  lineHeight: 1.25,
} as const;
