import { Box, Typography } from "@mui/material";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import { APPLICATIONS } from "../data";
import { BLUE, CONTENT_MAX, LINE, PANEL_BLUE, RADIUS } from "@/app/Common/ui";
import { VIDEO_GROUPS, VIDEO_COUNT } from "../content";
import { EYEBROW } from "./styles";
import { ICONS } from "./icons";

/**
 * The lead text and the page's H1, then "Watch before you specify": how many
 * videos there are and a jump link to each application.
 */
export function Intro() {
  return (
    <>
      {/* Intro: blue lead heading and text, then the H1 between two rules */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 5, md: 8 } }}>
        <Typography component="h2" sx={{ color: BLUE, fontWeight: 700, fontSize: { xs: "1.5rem", md: "2rem" }, lineHeight: 1.2 }}>
          A wide range of duties, one manufacturer
        </Typography>
        <Typography sx={{ mt: 1.5, maxWidth: 1250, color: "text.primary", fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.7 }}>
          HIFLUX valves, fittings and tubing are selected for the specific demands of each application, from 700 bar hydrogen refuelling to
          150,000 psi research rigs and 1200°F steam service. We supply them to engineers, contractors and laboratories across the UK and EU,
          matched to the media, pressure and temperature of the job.
        </Typography>
        <Box aria-hidden sx={{ mt: 2.5, width: 80, height: 3, bgcolor: BLUE }} />

        <Box sx={{ mt: { xs: 5, md: 8 }, py: { xs: 3, md: 4.5 }, borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
          <Typography component="h1" sx={{ textAlign: "center", fontWeight: 500, fontSize: { xs: "1.7rem", md: "2.6rem" }, lineHeight: 1.15, maxWidth: 1200, mx: "auto" }}>
            High-pressure valves and fittings for hydrogen, oil &amp; gas, research, chemical and power
          </Typography>
          <Typography sx={{ mt: 1.25, textAlign: "center", color: "text.secondary", fontSize: { xs: "1rem", md: "1.15rem" } }}>
            Components matched to the duty, not the catalogue.
          </Typography>
        </Box>

        {/* What the videos show: count, the five scenes, jump links and the credit note */}
        <Box
          sx={{
            mt: { xs: 4, md: 6 },
            bgcolor: PANEL_BLUE,
            borderLeft: `4px solid ${BLUE}`,
            borderRadius: RADIUS,
            px: { xs: 2.5, md: 4.5 },
            py: { xs: 3, md: 4 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1.15fr" },
            gap: { xs: 3, lg: 6 },
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
            <PlayCircleOutlineIcon sx={{ fontSize: 44, color: BLUE, flexShrink: 0, mt: 0.25 }} />
            <Box>
              <Typography sx={{ ...EYEBROW, color: BLUE }}>Watch before you specify</Typography>
              <Typography component="p" sx={{ mt: 0.5, fontWeight: 700, fontSize: { xs: "1.3rem", md: "1.55rem" }, lineHeight: 1.2 }}>
                {VIDEO_COUNT} videos, {APPLICATIONS.length} applications
              </Typography>
              <Typography sx={{ mt: 1, color: "text.secondary", fontSize: { xs: "0.95rem", md: "1rem" }, lineHeight: 1.65 }}>
                A 700 bar hydrogen fill, a production well pad, an ethylene plant, a combined cycle power station and a hydrogen test lab.
                Each plays right here, and links to the HIFLUX components we recommend for that duty.
              </Typography>
            </Box>
          </Box>
          <Box>
            <Box component="nav" aria-label="Jump to a video" sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {VIDEO_GROUPS.flatMap((g) => g.clips).map((c) => {
                const Icon = ICONS[c.slug] ?? ScienceOutlinedIcon;
                return (
                  <Box
                    key={c.id}
                    component="a"
                    href={`#video-${c.slug}`}
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      px: 1.5,
                      py: 0.85,
                      bgcolor: "#fff",
                      border: `1px solid ${LINE}`,
                      borderRadius: "999px",
                      color: "text.primary",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      textDecoration: "none",
                      transition: "border-color 0.2s ease, color 0.2s ease",
                      "&:hover": { borderColor: BLUE, color: BLUE },
                    }}
                  >
                    <Icon sx={{ fontSize: 18, color: BLUE }} />
                    {c.title}
                  </Box>
                );
              })}
            </Box>
            <Box sx={{ mt: 2, display: "flex", gap: 0.75, alignItems: "flex-start" }}>
              <InfoOutlinedIcon sx={{ fontSize: 16, color: "text.secondary", mt: 0.2 }} />
              <Typography sx={{ color: "text.secondary", fontSize: "0.8rem", lineHeight: 1.5 }}>
                Videos are by third parties, credited under each one, and shown for illustration only. No endorsement of HIFLUX or Hiflux UK is
                implied.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
