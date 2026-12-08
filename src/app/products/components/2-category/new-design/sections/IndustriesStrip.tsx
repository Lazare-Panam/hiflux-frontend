"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, PANEL_BLUE } from "@/app/Common/ui";
import { APP_PHOTOS } from "@/app/applications/visuals";
import type { Industry } from "../../../../data/valveGuide";
import SectionHeader from "../../../shared/SectionHeader";
import SwipeRail from "../../../shared/SwipeRail";
import Wide from "../../../shared/Wide";
import { industryLayout } from "./industryLayout";

/**
 * "Applications & Industries": a photo grid for any number of industries
 * (the layout for each count is in industryLayout.ts). Each photo carries a
 * white label (name, one fact, arrow) and opens its application page. Photos
 * from applications/visuals.ts; credits shown where the licence asks.
 *
 * Use: <IndustriesStrip text="..." industries={[{ label, slug, text }, ...]} title="..." />
 */
export default function IndustriesStrip({ text, industries, title = "Where HIFLUX Valves Are Used" }: { text: string; industries: Industry[]; title?: string }) {
  const credits = industries.map((i) => APP_PHOTOS[i.slug]).filter((p) => p?.credit);
  const layout = industryLayout(industries.length);
  return (
    <Box component="section" sx={{ bgcolor: PANEL_BLUE, py: { xs: 6, md: 8 } }}>
      <Wide>
        <SectionHeader eyebrow="Applications & Industries" title={title} sub={text} />
        <SwipeRail
          component="ul"
          sx={{
            listStyle: "none",
            p: 0,
            m: 0,
            display: "grid",
            gap: { xs: 1.5, md: 2 },
            gridTemplateColumns: layout.columns,
            gridAutoRows: { xs: 240, md: layout.rowHeight },
            ...(layout.first ? { "& > li:first-of-type": layout.first } : {}),
            "@media (max-width: 599.95px)": { "& > li": { height: 300 } },
          }}
        >
          {industries.map((ind, i) => {
            const photo = APP_PHOTOS[ind.slug];
            const big = layout.featureFirst && i === 0;
            return (
              <Box component="li" key={ind.slug}>
                <Box
                  component={Link}
                  href={`/applications#${ind.slug}`}
                  sx={{
                    position: "relative",
                    display: "block",
                    height: "100%",
                    borderRadius: "6px",
                    overflow: "hidden",
                    bgcolor: "#dfe8f1",
                    color: "text.primary",
                    textDecoration: "none",
                    boxShadow: "0 10px 26px rgba(0,40,90,0.10)",
                    "& img": { transition: "transform 0.5s ease" },
                    "&:hover img": { transform: "scale(1.05)" },
                    "&:hover .label": { borderLeftColor: BLUE },
                    "&:hover .go": { bgcolor: BLUE, color: "#fff", transform: "translateX(2px)" },
                  }}
                >
                  {photo && <Image src={photo.src} alt={photo.alt} fill sizes={big ? "(max-width: 1200px) 100vw, 45vw" : "(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 25vw"} style={{ objectFit: "cover" }} />}
                  <Box
                    className="label"
                    sx={{
                      position: "absolute",
                      left: { xs: 12, md: 16 },
                      right: { xs: 12, md: 16 },
                      bottom: { xs: 12, md: 16 },
                      maxWidth: big ? 440 : 360,
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      bgcolor: "rgba(255,255,255,0.96)",
                      borderRadius: "4px",
                      borderLeft: "3px solid transparent",
                      px: 2,
                      py: 1.5,
                      boxShadow: "0 8px 22px rgba(0,30,70,0.14)",
                      transition: "border-color 0.2s ease",
                    }}
                  >
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography sx={{ fontWeight: 800, fontSize: big ? { xs: "1.05rem", md: "1.25rem" } : "1rem", lineHeight: 1.25 }}>{ind.label}</Typography>
                      <Typography sx={{ mt: 0.4, fontSize: "0.84rem", color: "text.secondary", lineHeight: 1.45 }}>{ind.text}</Typography>
                    </Box>
                    <Box className="go" sx={{ width: 34, height: 34, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", bgcolor: "rgba(0,114,188,0.10)", color: BLUE, transition: "all 0.2s ease" }}>
                      <ArrowForwardIcon sx={{ fontSize: 18 }} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </SwipeRail>
        {credits.length > 0 && (
          <Typography className="no-caps" sx={{ mt: 1.5, fontSize: "0.72rem", color: "text.secondary" }}>
            Photo credits:{" "}
            {credits.map((c, i) => (
              <span key={c!.src}>
                {i > 0 && "; "}
                <Box component="a" href={c!.creditUrl} target="_blank" rel="noopener noreferrer" sx={{ color: "inherit" }}>
                  {c!.credit}
                </Box>
              </span>
            ))}
          </Typography>
        )}
      </Wide>
    </Box>
  );
}
