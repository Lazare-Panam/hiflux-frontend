/**
 * Top of /contact: a stock video of people talking through a project (Pexels,
 * free licence), with the title and breadcrumb bottom left. Same layout as the
 * Certifications, News and Applications heroes.
 */
import { Box, Typography } from "@mui/material";
import { CONTENT_MAX } from "@/app/Common/ui";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";

const VIDEO = "https://pblol2.blob.core.windows.net/hiflux/contact-hero.mp4";
const POSTER = "https://pblol2.blob.core.windows.net/hiflux/contact-hero.jpg";

export default function ContactHero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        height: { xs: 380, md: "min(68vh, 640px)" },
        minHeight: { md: 460 },
        bgcolor: "#dfe6ee",
      }}
    >
      <Box
        component="video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        poster={POSTER}
        src={VIDEO}
        sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,45,90,0.78) 0%, rgba(0,45,90,0.3) 45%, rgba(0,45,90,0) 68%), linear-gradient(to right, rgba(0,45,90,0.45) 0%, rgba(0,45,90,0) 50%)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          pb: { xs: 2.5, md: 4 },
          color: "#fff",
        }}
      >
        <Typography
          component="h1"
          sx={{ fontWeight: 700, fontSize: { xs: "2rem", md: "3.2rem" }, lineHeight: 1.05, textShadow: "0 2px 12px rgba(0,30,60,0.35)" }}
        >
          Contact Us
        </Typography>
        <Typography
          sx={{
            mt: 1.25,
            color: "rgba(255,255,255,0.92)",
            fontSize: { xs: "0.98rem", md: "1.08rem" },
            lineHeight: 1.6,
            maxWidth: 640,
            textShadow: "0 1px 8px rgba(0,30,60,0.35)",
          }}
        >
          High-pressure valve quotes and technical help. Send us your requirements and we&apos;ll come back with the
          right HIFLUX part numbers, documentation and a price.
        </Typography>
        <Box sx={{ mt: 1.5 }}>
          <PageBreadcrumbs tone="light" items={[{ label: "Contact Us" }]} />
        </Box>
      </Box>
    </Box>
  );
}
