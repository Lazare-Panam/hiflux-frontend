import { Box, Typography } from "@mui/material";
import { CONTENT_MAX } from "@/app/Common/ui";
import { APPLICATIONS } from "../data";
import { CAPS_HEADING } from "./styles";
import ApplicationBlock from "./ApplicationBlock";

/**
 * The heart of the page: one block per application (hydrogen, wellhead,
 * research, chemical, power) with its photo, a summary, key facts and the
 * HIFLUX components recommended for it, each linking to its product page.
 * Content: APPLICATIONS in ../data.ts, photos in ../visuals.ts, component
 * links from linkFor() in ../content.ts.
 */
export function ApplicationBlocks() {
  return (
    <>
      {/* Lead-in to the five application sections */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 7, md: 11 }, pb: { xs: 1, md: 2 } }}>
        <Typography component="h2" sx={CAPS_HEADING}>
          Our five applications in detail
        </Typography>
      </Box>

      {/* One block per application: a photo band (the whole photo on a soft,
          blurred copy of itself), a white panel overlapping the band's lower
          edge (alternating sides), then the recommended components as cards. */}
      {APPLICATIONS.map((app, i) => (
        <ApplicationBlock key={app.slug} app={app} i={i} />
      ))}
    </>
  );
}
