// The Applications page: www.hiflux.uk.com/applications
//
// This file sets the page title for Google (generateMetadata) and lists the
// sections in order. Each section is a file in ./sections; the words, videos
// and lists they show are in ./content.ts, and the five applications
// (hydrogen, wellhead, research, chemical, power) are in ./data.ts.
//
// No "use client" here or in the sections: nothing on this page needs to
// remember anything or react to clicks in code, so it is all rendered on the
// server as plain HTML. (The video player, YouTubeVideo, is its own client
// component.)
import type { Metadata } from "next";
import { Box } from "@mui/material";
import { sectionFont } from "@/app/Common/ui";
import ApplicationsFaq from "./ApplicationsFaq";
import { FAQ } from "./content";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { VideoGroups } from "./sections/VideoGroups";
import { InFocus } from "./sections/InFocus";
import { ApplicationBlocks } from "./sections/ApplicationBlocks";
import { IndustryExamples } from "./sections/IndustryExamples";
import { NotSure } from "./sections/NotSure";
import { PhotoCredits } from "./sections/PhotoCredits";

export async function generateMetadata(): Promise<Metadata> {
  const title =
    "Applications | Hydrogen, Wellhead, Research, Chemical & Power | Hiflux UK";
  const description =
    "High-pressure valves, fittings and tubing engineered for hydrogen refuelling, wellhead pressure control, research and test rigs, chemical processing and power generation.";
  const url = "https://www.hiflux.uk.com/applications";
  const images = [
    "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/logo.png",
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Hiflux UK",
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function ApplicationsIndexPage() {
  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff" }}>
      <Hero />
      <Intro />
      <VideoGroups />
      <InFocus />
      <ApplicationBlocks />
      <IndustryExamples />
      <NotSure />
      <ApplicationsFaq items={FAQ} />
      <PhotoCredits />
    </Box>
  );
}
