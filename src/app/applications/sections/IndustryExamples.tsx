import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { BLUE, CONTENT_MAX, GREY_BG, LINE, RADIUS } from "@/app/Common/ui";
import { INDUSTRIES, INDUSTRY_PHOTOS } from "../content";
import { CAPS_HEADING } from "./styles";

/**
 * "Examples of industry solutions": two photos and two lists of industries;
 * entries with a link jump to their application on this page.
 * Content: INDUSTRIES and INDUSTRY_PHOTOS in ../content.ts.
 */
export function IndustryExamples() {
  return (
    <>
      {/* Examples of industry solutions: photo, two lists, photo */}
      <Box component="section" sx={{ pt: { xs: 6, md: 10 } }}>
        <Typography component="h2" sx={{ ...CAPS_HEADING, px: 2 }}>
          Examples of industry solutions
        </Typography>
        <Box sx={{ mt: { xs: 3, md: 5 }, bgcolor: GREY_BG, py: { xs: 5, md: 8 } }}>
          <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
            <Typography sx={{ color: "text.primary", fontSize: { xs: "0.98rem", md: "1.05rem" }, lineHeight: 1.7, maxWidth: 1250 }}>
              HIFLUX valves, fittings and tubing are built for gas and liquid service at high pressure. They are used in, amongst others, the
              following:
            </Typography>
            <Box
              sx={{
                mt: { xs: 3, md: 4 },
                display: "grid",
                gap: { xs: 2, md: 3 },
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1.2fr 1fr 1fr 1.2fr" },
                alignItems: "stretch",
              }}
            >
              {[INDUSTRY_PHOTOS[0], null, null, INDUSTRY_PHOTOS[1]].map((photo, n) =>
                photo ? (
                  <Box key={photo.src} sx={{ position: "relative", minHeight: { xs: 200, lg: 0 }, borderRadius: RADIUS, overflow: "hidden", display: { xs: "none", sm: "block" } }}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1200px) 50vw, 25vw" style={{ objectFit: "cover" }} />
                  </Box>
                ) : (
                  <Box
                    key={n}
                    component="ul"
                    sx={{ m: 0, px: 2.5, py: 2, listStyle: "none", bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: RADIUS, display: "grid", gap: 0.25 }}
                  >
                    {INDUSTRIES[n - 1].map(([label, slug]) => (
                      <Box key={label} component="li" sx={{ display: "flex", alignItems: "center", gap: 1.25, py: 0.6 }}>
                        <Box aria-hidden sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: BLUE, flexShrink: 0 }} />
                        {slug ? (
                          <Box component="a" href={`#${slug}`} sx={{ color: BLUE, fontWeight: 600, fontSize: "0.98rem", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                            {label}
                          </Box>
                        ) : (
                          <Typography sx={{ fontSize: "0.98rem" }}>{label}</Typography>
                        )}
                      </Box>
                    ))}
                  </Box>
                ),
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
