"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { APP_PHOTOS, APP_VISUALS } from "@/app/applications/visuals";
import { APPLICATIONS as APP_DATA } from "@/app/applications/data";
import { BLUE, CONTENT_MAX, GREY_BG, LINE, PANEL_BLUE, RADIUS, TitleBand, sectionFont, solidButtonSx } from "../Common/ui";

// "Where our components are used": a framed feature panel. The selected
// application's photo shows large (sized so the 1,800 px source photos stay
// sharp), with its name, short description and key facts; beside it, a list
// of all five applications with thumbnails. Hover or focus swaps the photo.
// Text and facts come from the application pages (applications/data.ts and
// visuals.ts); photo credits are shown where the licence requires.
const ORDER = ["wellhead-pressure-control", "hydrogen-refuelling", "research-and-testing", "chemical-processing", "power-generation"];

const SHORT: Record<string, string> = {
  "wellhead-pressure-control": "Wellhead & pressure control",
  "hydrogen-refuelling": "Hydrogen refuelling",
  "research-and-testing": "Research & testing",
  "chemical-processing": "Chemical processing",
  "power-generation": "Power generation",
};

const ITEMS = ORDER.map((slug) => {
  const data = APP_DATA.find((a) => a.slug === slug);
  return {
    slug,
    label: SHORT[slug],
    text: data?.description ?? "",
    facts: APP_VISUALS[slug]?.facts ?? [],
    photo: APP_PHOTOS[slug],
  };
});

export default function IndustriesSection() {
  const [active, setActive] = useState(ITEMS[0].slug);
  const current = ITEMS.find((i) => i.slug === active) ?? ITEMS[0];

  return (
    <Box component="section" sx={{ ...sectionFont, mt: { xs: 2, md: 4 } }}>
      <TitleBand>Where our components are used</TitleBand>

      <Box sx={{ bgcolor: GREY_BG, px: { xs: 2, md: 4 }, py: { xs: 4, md: 6 } }}>
        <Box
          sx={{
            maxWidth: CONTENT_MAX,
            mx: "auto",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.6fr 1fr" },
            bgcolor: "#fff",
            borderRadius: RADIUS,
            overflow: "hidden",
            boxShadow: "0 18px 40px rgba(15,40,70,0.10)",
          }}
        >
          {/* Large photo with caption */}
          <Box component={Link} href={`/applications#${current.slug}`} sx={{ position: "relative", display: "block", minHeight: { xs: 400, md: 500 }, color: "#fff", textDecoration: "none" }}>
            {ITEMS.map((it) => (
              <Image
                key={it.slug}
                src={it.photo.src}
                alt={it.slug === active ? it.photo.alt : ""}
                fill
                sizes="(max-width: 900px) 100vw, 60vw"
                style={{ objectFit: "cover", opacity: it.slug === active ? 1 : 0, transition: "opacity 0.45s ease" }}
              />
            ))}
            <Box aria-hidden sx={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(4,20,31,0) 35%, rgba(4,20,31,0.82) 100%)" }} />
            <Box sx={{ position: "absolute", left: 0, right: 0, bottom: 0, p: { xs: 2.5, md: 4 } }}>
              <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.6rem", md: "2.1rem" }, lineHeight: 1.1, color: "inherit" }}>
                {current.label}
              </Typography>
              <Typography sx={{ mt: 1, maxWidth: 560, display: { xs: "none", sm: "block" }, fontSize: { xs: "0.95rem", md: "1.02rem" }, lineHeight: 1.5, color: "rgba(255,255,255,0.9)" }}>
                {current.text}
              </Typography>
              <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
                {current.facts.map((f) => (
                  <Box key={f.label} sx={{ px: 1.5, py: 0.75, bgcolor: "rgba(0,114,188,0.85)", borderRadius: RADIUS }}>
                    <Typography sx={{ fontWeight: 700, fontSize: "1rem", lineHeight: 1.1, color: "#fff" }}>{f.value}</Typography>
                    <Typography sx={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.85)" }}>{f.label}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* List of applications */}
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: { xs: 1.5, md: 2.5 }, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1 }}>
            {ITEMS.map((it) => {
              const on = it.slug === active;
              return (
                <Box component="li" key={it.slug}>
                  <Box
                    component={Link}
                    href={`/applications#${it.slug}`}
                    onMouseEnter={() => setActive(it.slug)}
                    onFocus={() => setActive(it.slug)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      p: 1,
                      pr: 1.5,
                      borderRadius: RADIUS,
                      textDecoration: "none",
                      color: on ? BLUE : "text.primary",
                      bgcolor: on ? PANEL_BLUE : "transparent",
                      borderLeft: `4px solid ${on ? BLUE : "transparent"}`,
                      transition: "background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease",
                      "&:hover .go": { transform: "translateX(4px)" },
                    }}
                  >
                    <Box sx={{ position: "relative", width: 88, height: 60, flexShrink: 0, borderRadius: RADIUS, overflow: "hidden", border: `1px solid ${LINE}` }}>
                      <Image src={it.photo.src} alt="" fill sizes="88px" style={{ objectFit: "cover" }} />
                    </Box>
                    <Typography sx={{ flex: 1, fontWeight: on ? 700 : 600, fontSize: "1.05rem", lineHeight: 1.25, color: "inherit" }}>{it.label}</Typography>
                    <ArrowForwardIcon className="go" sx={{ fontSize: 18, color: BLUE, transition: "transform 0.2s ease" }} />
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box sx={{ textAlign: "center", mt: { xs: 3, md: 4 } }}>
          <Box component={Link} href="/applications" sx={solidButtonSx}>
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
            Explore all applications
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
