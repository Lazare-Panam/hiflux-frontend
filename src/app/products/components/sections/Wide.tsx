import { Box, type BoxProps } from "@mui/material";
import { CONTENT_MAX } from "@/app/Landing/ui";

/**
 * Section content width used on the homepage (CONTENT_MAX, 16/32px gutters).
 * Use it instead of MUI's Container so product pages line up with the homepage.
 */
export default function Wide({ sx, ...rest }: BoxProps) {
  return <Box {...rest} sx={[{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }, ...(Array.isArray(sx) ? sx : [sx])]} />;
}
