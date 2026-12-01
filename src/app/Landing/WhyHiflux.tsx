"use client";

import { useRef, useState } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import Link from "next/link";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Image from "next/image";
import { CONTENT_MAX, LINE, PANEL_BLUE, RADIUS, SectionTitle, sectionFont } from "./ui";

// "Why Hiflux UK" (Schwer's "Why we're the right choice for you"): a carousel
// of reason cards, four at a time on desktop, each a real photo over a
// light-blue text panel (no product cut-outs, so nothing repeats the product
// sections below). Every claim is taken from existing
// site copy (about, certifications, category and hero text).
// Photos: free-licence images from Wikimedia Commons, hosted in our blob
// (hiflux/Homepage/). Credits are listed on /image-credits (footer link).
const PHOTO_BASE = "https://pblol2.blob.core.windows.net/hiflux/Homepage";

const REASONS = [
  {
    title: "Genuine HIFLUX product",
    photo: { src: `${PHOTO_BASE}/why-genuine-machining.jpg`, alt: "Precision CNC machining centre", credit: "Graibeard, CC BY-SA 2.0", creditUrl: "https://commons.wikimedia.org/wiki/File:DeckelMaho-DMU50e-MachiningCenter.jpg" },
    text: "Authorised UK and EU distributor for HIFLUX Co., Ltd of Daejeon, South Korea, manufacturing ultra high-pressure parts since 2010.",
    href: "/about",
  },
  {
    title: "Rated to 150,000 psi",
    photo: { src: `${PHOTO_BASE}/why-pressure-tank.jpg`, alt: "High-pressure hydrogen storage tank", credit: "Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Toyota_Mirai_high-pressure_hydrogen_tank_SAO_2016_9036.jpg" },
    text: "Cone and thread valves, fittings and tubing from 10,000 to 150,000 psi for the most demanding service.",
    href: "/products",
  },
  {
    title: "Documented and traceable",
    photo: { src: `${PHOTO_BASE}/why-traceable-calipers.jpg`, alt: "Precision measuring calipers", credit: "Gerardolagunes, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Caliper_machinist_tool.jpg" },
    text: "Manufacturer material certificates traceable to the batch, available on request with your order.",
    href: "/certifications",
  },
  {
    title: "Hydrogen specialist",
    photo: { src: `${PHOTO_BASE}/why-hydrogen-station.jpg`, alt: "Hydrogen refuelling station", credit: "Syced, CC0", creditUrl: "https://commons.wikimedia.org/wiki/File:Hydrogen_recharging_station,_by_Iwatani_in_Ariake.jpg" },
    text: "A designated Hydrogen Specialist Company under Korea's MOTIE, with KS-certified manual valves for hydrogen refuelling stations.",
    href: "/applications/hydrogen-refuelling",
  },
  {
    title: "ISO certified manufacturer",
    photo: { src: `${PHOTO_BASE}/why-iso-measuring.jpg`, alt: "Coordinate measuring machine for quality inspection", credit: "Turbonut, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Example_of_a_Cylindrical_Coordinate_Measuring_Machine.jpg" },
    text: "HIFLUX is certified to KS Q ISO 9001:2015, KS I ISO 14001:2015 and ISO 45001:2018.",
    href: "/certifications",
  },
  {
    title: "Special materials",
    photo: { src: `${PHOTO_BASE}/why-materials-machine-shop.jpg`, alt: "Machine shop with metal lathes", credit: "NOIRLab/NSF/AURA/T. Slovinský, CC BY 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:NOIRLab_HQ_Machine_Shop_(6V6A0724-CC).jpg" },
    text: "316 stainless steel as standard, with Hastelloy, Inconel 600/625/825, Nickel 200 and Titanium where the service requires them.",
    href: "/products",
  },
  {
    title: "Prices online",
    photo: { src: `${PHOTO_BASE}/why-prices-lab.jpg`, alt: "Laboratory gas cylinder with pressure regulator", credit: "Hey Paul from Sacramento, CA, USA, CC BY 2.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Gas_Chromatography_Laboratory_-_(1).jpg" },
    text: "Standard items are priced online in the shop. Projects and larger quantities are quoted by our team.",
    href: "/shop",
  },
  {
    title: "UK and EU support",
    photo: { src: `${PHOTO_BASE}/why-support-engineer.jpg`, alt: "Engineer operating a milling machine", credit: "Shadychiri, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Lathe_machinist.jpg" },
    text: "Technical and documentation support for UK and EU projects, from choosing a series to the paperwork.",
    href: "/contact",
  },
];

const PER_PAGE_DESKTOP = 4;

export default function WhyHiflux() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageTotal, setPageTotal] = useState(Math.ceil(REASONS.length / PER_PAGE_DESKTOP));

  // One "page" = one visible width of cards, whatever the screen size.
  const measure = () => {
    const el = rowRef.current;
    if (!el) return pageTotal;
    const n = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    if (n !== pageTotal) setPageTotal(n);
    return n;
  };
  const goTo = (p: number) => {
    const el = rowRef.current;
    if (!el) return;
    const n = measure();
    el.scrollTo({ left: ((p + n) % n) * el.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = rowRef.current;
    if (!el) return;
    measure();
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", pt: { xs: 7, md: 10 }, pb: { xs: 4, md: 6 } }}>
      <SectionTitle>Why Hiflux UK</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
        <Box
          ref={rowRef}
          onScroll={onScroll}
          onMouseEnter={measure}
          sx={{
            display: "grid",
            gridAutoFlow: "column",
            // The gap lives in each card's padding, so one page is exactly the row width.
            gridAutoColumns: { xs: "100%", sm: "50%", lg: "25%" },
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
            mx: { xs: -1, md: -1.25 },
          }}
        >
          {REASONS.map((r) => (
            <Box key={r.title} sx={{ scrollSnapAlign: "start", px: { xs: 1, md: 1.25 }, display: "flex" }}>
              <Box
                component={Link}
                href={r.href}
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: RADIUS,
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "text.primary",
                  border: `1px solid ${LINE}`,
                  transition: "box-shadow 0.2s ease",
                  "&:hover": { boxShadow: "0 12px 28px rgba(0,83,155,0.12)" },
                  "&:hover h3": { color: "primary.main" },
                }}
              >
                <Box sx={{ position: "relative", height: 190, bgcolor: "#E4EAF1", overflow: "hidden", "& img": { transition: "transform 0.4s ease" }, "a:hover & img": { transform: "scale(1.04)" } }}>
                  <Image src={r.photo.src} alt={r.photo.alt} fill sizes="(max-width: 600px) 100vw, 25vw" style={{ objectFit: "cover" }} />
                </Box>
                <Box sx={{ flex: 1, bgcolor: PANEL_BLUE, px: 2.75, pt: 2.5, pb: 3 }}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.3rem", lineHeight: 1.2, mb: 1, transition: "color 0.2s ease" }}>
                    {r.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.98rem", lineHeight: 1.55, color: "text.secondary" }}>{r.text}</Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Dots + arrows, like Schwer */}
        <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", mt: 2.5, minHeight: 40 }}>
          <Box sx={{ display: "flex", gap: 1 }}>
            {Array.from({ length: pageTotal }).map((_, i) => (
              <Box
                key={i}
                component="button"
                type="button"
                aria-label={`Show page ${i + 1}`}
                onClick={() => goTo(i)}
                sx={{
                  width: 12,
                  height: 12,
                  p: 0,
                  borderRadius: "50%",
                  cursor: "pointer",
                  border: "2px solid",
                  borderColor: i === page ? "primary.main" : "rgba(15,40,70,0.25)",
                  bgcolor: i === page ? "primary.main" : "transparent",
                  transition: "all 0.2s ease",
                }}
              />
            ))}
          </Box>
          <Box sx={{ position: { md: "absolute" }, right: 0, display: "flex", gap: 0.5, ml: { xs: 2, md: 0 } }}>
            <IconButton aria-label="Previous reasons" onClick={() => goTo(page - 1)} size="small">
              <ChevronLeftIcon />
            </IconButton>
            <IconButton aria-label="Next reasons" onClick={() => goTo(page + 1)} size="small">
              <ChevronRightIcon />
            </IconButton>
          </Box>
        </Box>
            </Box>
    </Box>
  );
}
