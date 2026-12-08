import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { BRAND } from "./styles";

/** "£123.00 per unit" in a light-blue box with a blue edge. */
export default function PriceTag({ price }: { price: string }) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "baseline",
        gap: 0.5,
        mt: 2.5,
        px: 2,
        py: 1,
        bgcolor: alpha(BRAND, 0.06),
        borderRadius: "8px",
        borderLeft: `4px solid ${BRAND}`,
      }}
    >
      <Typography sx={{ fontSize: "1.9rem", fontWeight: 800, color: BRAND }}>
        £{price}
      </Typography>
      <Typography sx={{ fontSize: "0.8rem", color: "text.secondary" }}>per unit</Typography>
    </Box>
  );
}
