/** Small blue capitals above headings on the series page. */
export const eyebrow = { color: "primary.main", fontWeight: 800, fontSize: "0.74rem", letterSpacing: "0.16em", textTransform: "uppercase !important" } as const;

// On phones both columns flatten into one list ordered by `order`, so the
// title comes first; from md up they are two independent columns.
export const column = { display: { xs: "contents", md: "flex" }, flexDirection: "column", gap: 3, minWidth: 0 } as const;
