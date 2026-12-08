import { Box, CircularProgress, Typography } from "@mui/material";
import { SERIES_SEO, seriesHeading } from "./seriesSeo";
import { BRAND, MAXW } from "./styles";

/** Full-height centred message (errors, "not found"). */
export function Centered({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
      {children}
    </Box>
  );
}

/** Centred grey message, e.g. "Series not found." */
export function Message({ children }: { children: React.ReactNode }) {
  return (
    <Centered>
      <Typography sx={{ color: "text.secondary" }}>{children}</Typography>
    </Centered>
  );
}

/**
 * Shown while the series loads in the browser. This is also what crawlers
 * get from the server, so it keeps the page's H1 and description.
 */
export function LoadingState({ seriesId }: { seriesId: string }) {
  return (
    <Box sx={{ maxWidth: MAXW, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 4, md: 6 } }}>
      <Typography component="h1" sx={{ fontSize: { xs: "2.3rem", md: "3.2rem" }, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.03em" }}>
        {seriesHeading(seriesId)}
      </Typography>
      {SERIES_SEO[seriesId] && (
        <Typography sx={{ mt: 2, maxWidth: 760, color: "text.secondary", fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.6 }}>
          {SERIES_SEO[seriesId].description}
        </Typography>
      )}
      <Centered>
        <CircularProgress sx={{ color: BRAND }} />
      </Centered>
    </Box>
  );
}
