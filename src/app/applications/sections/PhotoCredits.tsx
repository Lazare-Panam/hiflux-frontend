import { Box, Typography } from "@mui/material";
import { APP_PHOTOS } from "../visuals";
import { GREY_BG } from "@/app/Common/ui";

/**
 * The small print at the bottom: who made the videos and photos, as their
 * licences require. Credits come from APP_PHOTOS in ../visuals.ts.
 */
export function PhotoCredits() {
  return (
    <>
      {/* Photo credits required by the CC BY licence */}
      <Box sx={{ bgcolor: GREY_BG, pb: 4 }}>
        <Typography
          sx={{
            px: 2,
            textAlign: "center",
            color: "text.secondary",
            fontSize: "0.72rem",
            lineHeight: 1.6,
          }}
        >
          Videos are by third parties and shown for illustration only; no endorsement is implied. Header film: Pexels. Photos: Wikimedia
          Commons —{" "}
          {Object.values(APP_PHOTOS)
            .filter((p) => p.credit)
            .map((p, n, arr) => (
              <Box component="span" key={p.src}>
                <Box
                  component="a"
                  href={p.creditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "inherit" }}
                >
                  {p.credit}
                </Box>
                {n < arr.length - 1 ? "; " : ""}
              </Box>
            ))}
          .
        </Typography>
      </Box>
    </>
  );
}
