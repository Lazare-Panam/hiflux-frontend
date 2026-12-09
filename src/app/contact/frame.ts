import { BLUE, LINE, RADIUS } from "@/app/Common/ui";

/** The one card frame of the enquiry section: white, thin border, blue top line, square corners. */
export const FRAME_SX = {
  bgcolor: "#fff",
  border: `1px solid ${LINE}`,
  borderTop: `4px solid ${BLUE}`,
  borderRadius: RADIUS,
  p: { xs: 3, md: 4 },
} as const;
