// Small style pieces shared by several About sections, so each card and
// icon looks the same everywhere. Use them inside an sx prop, e.g.
//   <Box sx={{ ...CARD, p: 3 }}>      or      <Box sx={iconBox(48)}>
import { BLUE, LINE } from "@/app/Common/ui";

/** White card with a thin border and slightly rounded corners. */
export const CARD = {
  bgcolor: "#fff",
  border: `1px solid ${LINE}`,
  borderRadius: "6px",
} as const;
/** Square, light-blue tile that holds an icon (size in px). */
export const iconBox = (size = 44) =>
  ({
    width: size,
    height: size,
    flexShrink: 0,
    borderRadius: "8px",
    display: "grid",
    placeItems: "center",
    bgcolor: "rgba(0,114,188,0.08)",
    color: BLUE,
  }) as const;
