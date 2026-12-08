import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import YouTubeVideo from "../YouTubeVideo";
import { BLUE, CONTENT_MAX, PANEL_BLUE, RADIUS } from "@/app/Common/ui";
import { VIDEO_GROUPS } from "../content";
import { CAPS_HEADING } from "./styles";

/**
 * Video cards grouped by sector (oil & gas, hydrogen & energy). Each video
 * plays in place from YouTube. Content: VIDEO_GROUPS in ../content.ts.
 */
export function VideoGroups() {
  return (
    <>
      {/* Video cards, grouped by sector */}
      {VIDEO_GROUPS.map((g) => (
        <Box key={g.heading} component="section" sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 6, md: 10 } }}>
          <Typography component="h2" sx={CAPS_HEADING}>
            {g.heading}
          </Typography>
          <Box
            sx={{
              mt: { xs: 3, md: 5 },
              display: "grid",
              gap: { xs: 2, md: 2.5 },
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: `repeat(${g.clips.length}, 1fr)` },
            }}
          >
            {g.clips.map((c) => (
              <Box key={c.id} id={`video-${c.slug}`} sx={{ scrollMarginTop: 110, display: "flex", flexDirection: "column", bgcolor: PANEL_BLUE, borderRadius: RADIUS, overflow: "hidden" }}>
                <YouTubeVideo id={c.id} title={c.title} />
                <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", px: { xs: 2, md: 3 }, py: { xs: 2.25, md: 3 } }}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.1rem", md: "1.25rem" }, lineHeight: 1.25 }}>
                    {c.title}
                  </Typography>
                  <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: "0.95rem", lineHeight: 1.55 }}>{c.text}</Typography>
                  <Box sx={{ mt: "auto", pt: 1.75, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 1.5 }}>
                    <Box
                      component="a"
                      href={`#${c.slug}`}
                      sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: BLUE, fontWeight: 600, fontSize: "0.9rem", textDecoration: "none", "&:hover .go": { transform: "translateX(4px)" } }}
                    >
                      Recommended components
                      <ArrowForwardIcon className="go" sx={{ fontSize: 16, transition: "transform 0.2s ease" }} />
                    </Box>
                    <Typography component="span" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>
                      Video: {c.source}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </>
  );
}
