import { Box, Divider, Grid, Typography } from "@mui/material";
import type { KeyFeaturesInfo } from "@/api/useProductCatalog";

/** "Key features" from the API: heading, a line of text, and a two-column dotted list. */
export default function KeyFeatures({ features }: { features: KeyFeaturesInfo }) {
  return (
    <>
      <Divider sx={{ mb: 10 }} />
      <Box sx={{ mb: 10 }}>
        {features.heading && (
          <Typography
            variant="h3"
            sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800, mb: 2 }}
          >
            {features.heading}
          </Typography>
        )}
        {features.subtext && (
          <Typography
            sx={{
              color: "text.secondary",
              lineHeight: 1.8,
              mb: 5,
              maxWidth: 620,
            }}
          >
            {features.subtext}
          </Typography>
        )}
        <Grid container spacing={2}>
          {features.items?.map((feat) => (
            <Grid size={{ xs: 12, sm: 6 }} key={feat}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    flexShrink: 0,
                    mt: "6px",
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 14,
                    color: "text.secondary",
                    lineHeight: 1.7,
                  }}
                >
                  {feat}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}
