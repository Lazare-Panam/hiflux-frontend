/**
 * Top of /news: full-width looping film of an engineer studying technical
 * drawings (Pexels, free licence), with the title and breadcrumb bottom left.
 */
import { Box, Typography } from "@mui/material";
import { CONTENT_MAX } from "@/app/Common/ui";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";

export default function NewsHero() {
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
        poster="https://pblol2.blob.core.windows.net/hiflux/News/hero-drawings.jpg"
        src="https://pblol2.blob.core.windows.net/hiflux/News/hero-drawings.mp4"
        sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: { xs: "72% center", md: "center 38%" } }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,45,90,0.6) 0%, rgba(0,45,90,0.18) 40%, rgba(0,45,90,0) 62%), linear-gradient(to right, rgba(0,45,90,0.35) 0%, rgba(0,45,90,0) 45%)",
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
          sx={{
            fontWeight: 700,
            fontSize: { xs: "2rem", md: "3.2rem" },
            lineHeight: 1.05,
            textShadow: "0 2px 12px rgba(0,30,60,0.35)",
          }}
        >
          Insights, guides and updates
        </Typography>
        <Typography
          sx={{
            mt: 1.25,
            color: "rgba(255,255,255,0.92)",
            fontSize: { xs: "0.98rem", md: "1.08rem" },
            lineHeight: 1.6,
            maxWidth: 620,
            textShadow: "0 1px 8px rgba(0,30,60,0.35)",
          }}
        >
          Selection guides for high-pressure valves, fittings and regulators,
          plus Hiflux UK company news.
        </Typography>
        <Box sx={{ mt: 1.5 }}>
          <PageBreadcrumbs tone="light" items={[{ label: "News" }]} />
        </Box>
      </Box>
    </Box>
  );
}
