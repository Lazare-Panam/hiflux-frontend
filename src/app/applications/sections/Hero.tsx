import { Box, Typography } from "@mui/material";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { CONTENT_MAX } from "@/app/Common/ui";

/**
 * Top of the page: a looping aerial film of a process plant with the page
 * title and breadcrumb over it.
 */
export function Hero() {
  return (
    <>
      {/* Hero: full-width looping aerial film of a process plant (Pexels,
          free licence), title and breadcrumb at the bottom left */}
      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          height: { xs: 360, md: "min(68vh, 640px)" },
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
          poster="https://pblol2.blob.core.windows.net/hiflux/application/hero-refinery.jpg"
          src="https://pblol2.blob.core.windows.net/hiflux/application/hero-refinery.mp4"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,45,90,0.55) 0%, rgba(0,45,90,0.15) 38%, rgba(0,45,90,0) 60%)",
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
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 700,
              fontSize: { xs: "2rem", md: "3.2rem" },
              lineHeight: 1.05,
              textShadow: "0 2px 12px rgba(0,30,60,0.35)",
            }}
          >
            Applications and industries
          </Typography>
          <Box sx={{ mt: 1.5 }}>
            <PageBreadcrumbs tone="light" items={[{ label: "Applications" }]} />
          </Box>
        </Box>
      </Box>
    </>
  );
}
