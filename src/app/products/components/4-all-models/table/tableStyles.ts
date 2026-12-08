/** Shared look for the models table. */
export const BRAND = "#0072BC";
/** Monospace font for part numbers. */
export const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';
/** Thin line between rows. */
export const ROW_LINE = "1px solid rgba(15,40,70,0.07)";

/** Grey capitals in the table header. */
export const headerSx = {
  bgcolor: "#f6f9fc",
  borderBottom: "1px solid rgba(15,40,70,0.08)",
  fontWeight: 700,
  fontSize: "0.78rem",
  color: "#5b6b7c",
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
  py: 2,
  whiteSpace: "nowrap" as const,
};

/** Every body cell. */
export const cellSx = { py: 2.25, fontSize: "1rem", borderBottom: ROW_LINE, color: "text.primary", textTransform: "none" as const };
