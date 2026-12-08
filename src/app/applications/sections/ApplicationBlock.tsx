/**
 * One application on /applications (hydrogen, wellhead, ...): a large photo
 * with the ApplicationPanel overlapping its edge (sides alternate), then the
 * RecommendedComponents. Content: APPLICATIONS in ../data.ts, photos in
 * ../visuals.ts.
 */
import Image from "next/image";
import { Box } from "@mui/material";
import { CONTENT_MAX, GREY_BG, RADIUS } from "@/app/Common/ui";
import type { Application } from "../data";
import { APP_VISUALS, APP_PHOTOS } from "../visuals";
import { components, PHOTO_RATIO } from "../content";
import ApplicationPanel from "./ApplicationPanel";
import RecommendedComponents from "./RecommendedComponents";

export default function ApplicationBlock({ app, i }: { app: Application; i: number }) {
  const photo = APP_PHOTOS[app.slug];
  const v = APP_VISUALS[app.slug];
  const flip = i % 2 === 1;
  const parts = components(app).slice(0, 6);
  const src = photo?.src ?? v?.image ?? "";
  return (
    <Box
      id={app.slug}
      component="section"
      sx={{
        scrollMarginTop: 110,
        bgcolor: flip ? GREY_BG : "#fff",
        pb: { xs: 6, md: 9 },
      }}
    >
      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          pt: { xs: 5, md: 9 },
        }}
      >
        {/* The whole photo on one side, the white panel overlapping its edge from the other */}
        <Box
          sx={{
            position: "relative",
            display: { xs: "block", md: "flex" },
            justifyContent: flip ? "flex-end" : "flex-start",
            alignItems: "center",
            minHeight: { md: 520 },
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: { xs: "100%", md: "62%" },
              aspectRatio: String(PHOTO_RATIO[app.slug] ?? 4 / 3),
              borderRadius: RADIUS,
              overflow: "hidden",
              boxShadow: "0 18px 44px rgba(15,40,70,0.16)",
            }}
          >
            <Image
              src={src}
              alt={photo?.alt ?? app.h1}
              fill
              sizes="(max-width: 900px) 100vw, 62vw"
              style={{ objectFit: "cover" }}
            />
          </Box>

          <ApplicationPanel app={app} i={i} flip={flip} />
        </Box>

        {/* Recommended components */}
        <RecommendedComponents app={app} parts={parts} flip={flip} />
      </Box>
    </Box>
  );
}
