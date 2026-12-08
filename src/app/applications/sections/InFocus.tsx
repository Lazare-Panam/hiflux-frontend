import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import YouTubeVideo from "../YouTubeVideo";
import { BLUE, CONTENT_MAX, GREY_BG, RADIUS, solidButtonSx } from "@/app/Common/ui";
import { FOCUS } from "../content";
import { CAPS_HEADING } from "./styles";

/**
 * Two "in focus" blocks (hydrogen, process industry): a text panel beside a
 * video, on alternating sides. Content: FOCUS in ../content.ts.
 */
export function InFocus() {
  return (
    <>
      {/* "In focus" blocks: grey text panel beside a video, alternating sides */}
      {FOCUS.map((f, i) => (
        <Box key={f.heading} component="section" sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 6, md: 10 } }}>
          <Typography component="h2" sx={CAPS_HEADING}>
            {f.heading}
          </Typography>
          <Box
            sx={{
              mt: { xs: 3, md: 5 },
              display: "grid",
              gap: { xs: 2, md: 2.5 },
              gridTemplateColumns: { xs: "1fr", md: i % 2 ? "1.6fr 1fr" : "1fr 1.6fr" },
              alignItems: "center",
            }}
          >
            <Box sx={{ order: { md: i % 2 ? 2 : 1 } }}>
              <Box sx={{ boxShadow: "0 18px 44px rgba(15,40,70,0.14)", borderRadius: RADIUS }}>
                <YouTubeVideo id={f.video.id} title={f.video.title} />
              </Box>
              <Typography sx={{ mt: 1.25, textAlign: "center", color: "text.secondary", fontSize: "0.85rem" }}>
                {f.video.title} · Video: {f.video.source}
              </Typography>
            </Box>
            <Box sx={{ order: { md: i % 2 ? 1 : 2 }, bgcolor: GREY_BG, borderRadius: RADIUS, borderLeft: `4px solid ${BLUE}`, px: { xs: 2.5, md: 5 }, py: { xs: 3, md: 5 } }}>
              {f.blocks.map((b, n) => (
                <Box key={b.h} sx={{ mt: n ? { xs: 3, md: 4 } : 0 }}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.15rem", md: "1.35rem" }, lineHeight: 1.25 }}>
                    {b.h}
                  </Typography>
                  <Typography sx={{ mt: 1, color: "text.secondary", fontSize: { xs: "0.97rem", md: "1.02rem" }, lineHeight: 1.7 }}>{b.t}</Typography>
                </Box>
              ))}
              <Box sx={{ mt: 3 }}>
                <Link href={f.href} style={{ textDecoration: "none" }}>
                  <Box component="span" sx={solidButtonSx}>
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                    Read the full guide
                  </Box>
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>
      ))}
    </>
  );
}
