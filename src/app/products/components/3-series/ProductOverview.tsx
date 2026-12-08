import { Box, Typography } from "@mui/material";

/** "Overview" heading and the series description. */
export default function ProductOverview({ text }: { text: string }) {
  if (!text) return null;
  return (
    <Box sx={{ order: 6, mt: { md: 2 } }}>
      <Typography component="h2" sx={{ fontWeight: 800, fontSize: "1.4rem", pl: 1.5, borderLeft: "4px solid", borderColor: "primary.main", lineHeight: 1.2, mb: 2, textTransform: "none" }}>
        Overview
      </Typography>
      <Typography sx={{ fontSize: "1rem", color: "text.secondary", lineHeight: 1.85, textTransform: "none" }}>
        {text}
      </Typography>
    </Box>
  );
}
