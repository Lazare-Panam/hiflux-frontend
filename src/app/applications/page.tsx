import type { Metadata } from "next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import OilBarrelOutlinedIcon from "@mui/icons-material/OilBarrelOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import { APPLICATIONS, type Application } from "./data";
import { APP_VISUALS, APP_PHOTOS } from "./visuals";
import ApplicationsFaq from "./ApplicationsFaq";
import YouTubeVideo from "./YouTubeVideo";
import { guideSlug } from "@/app/news/data/posts/applications";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import {
  BLUE,
  CONTENT_MAX,
  GREY_BG,
  LINE,
  PANEL_BLUE,
  RADIUS,
  outlineButtonSx,
  sectionFont,
  solidButtonSx,
} from "@/app/Landing/ui";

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

const ICONS: Record<string, typeof ScienceOutlinedIcon> = {
  "hydrogen-refuelling": LocalGasStationOutlinedIcon,
  "wellhead-pressure-control": OilBarrelOutlinedIcon,
  "research-and-testing": ScienceOutlinedIcon,
  "chemical-processing": FactoryOutlinedIcon,
  "power-generation": BoltOutlinedIcon,
};

// Component name (from each page's "What we supply" table) -> the series or
// category page it links to. Names without a match are shown unlinked.
const P = "/products";
const COMPONENT_LINKS: [RegExp, string][] = [
  [/needle valve/i, `${P}/high-pressure-valves/ndl-ultra-100k`],
  [/check valve/i, `${P}/high-pressure-valves/chk-ultra-100k`],
  [/air operated/i, `${P}/high-pressure-valves/aov-nc-60k`],
  [/relief valve/i, `${P}/high-pressure-valves/saf-rel-factory-60k`],
  [
    /gauge valve|bleed valve|double block|high temperature valve/i,
    `${P}/high-pressure-valves/spc-ctrl-75k`,
  ],
  [/cone and thread fittings/i, `${P}/high-pressure-fittings/fit-ultra-150k`],
  [/manifold/i, `${P}/high-pressure-fittings/mfb-high-60k`],
  [/tooling/i, `${P}/high-pressure-tubing/tool-coning`],
  [/tube support/i, `${P}/high-pressure-tubing/sup-3line`],
  [/tube|nipple/i, `${P}/high-pressure-tubing`],
  [/regulator/i, `${P}/high-pressure-regulators`],
  [/gauges? and thermocouple/i, `${P}/pressure-temp-flow`],
];
const linkFor = (name: string) =>
  COMPONENT_LINKS.find(([re]) => re.test(name))?.[1];

function components(app: Application) {
  const t = app.blocks.find(
    (b) => b.type === "table" && b.heading === "What we supply",
  );
  return t && t.type === "table" ? t.rows : [];
}

const FAQ = [
  {
    q: "Are HIFLUX components suitable for hydrogen?",
    a: "Yes. HIFLUX makes valves and fittings for hydrogen refuelling stations, including KS-certified H70 manual valves (certificate KGS-23-0003), in cold-formed 316 stainless steel with metal-to-metal cone and thread connections.",
  },
  {
    q: "What is a cone and thread connection?",
    a: "A metal-to-metal seal made by a coned tube end seated in a matching cone in the fitting, held by a gland and collar on a left-hand thread. It needs no elastomer, holds to 150,000 psi and can be broken and remade, which is why test rigs and high-temperature lines use it.",
  },
  {
    q: "Which materials are available besides 316 stainless?",
    a: "316 stainless steel is standard. Hastelloy, Inconel 600/625/825, Nickel 200 and titanium are available where the media or temperature requires them. Send us the media and we will advise.",
  },
  {
    q: "Do you supply material certificates?",
    a: "Yes. Manufacturer material certification, traceable to the batch, is available on request. Tell us the documents you need when you enquire.",
  },
  {
    q: "What do you need from me to quote?",
    a: "The working pressure, temperature range, media, tube size and connection type, and the quantity. A part number or bill of materials is ideal if you have one.",
  },
];

const EYEBROW = {
  letterSpacing: "0.18em",
  fontSize: "0.72rem",
  fontWeight: 800,
  textTransform: "uppercase !important",
} as const;
// Each photo's own width / height, so it shows whole with no cropping.
const PHOTO_RATIO: Record<string, number> = {
  "hydrogen-refuelling": 1800 / 1401,
  "wellhead-pressure-control": 1800 / 1440,
  "research-and-testing": 1800 / 1277,
  "chemical-processing": 1800 / 1200,
  "power-generation": 1800 / 1349,
};
const CATALOGUE =
  "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";
const CHECKLIST = [
  "Media (gas or liquid, and what it is)",
  "Working pressure and temperature",
  "Tube size and connection type",
  "Manual, air operated or automated",
  "Certificates and documents you need",
];

// Videos from the internet showing the kind of plant each application covers
// (none are HIFLUX's own). Each plays in place from YouTube when clicked.
type Clip = { id: string; title: string; text: string; source: string; slug: string };
const VIDEO_GROUPS: { heading: string; clips: Clip[] }[] = [
  {
    heading: "In use in oil, gas and process plants",
    clips: [
      {
        id: "HFUckdrdRYM",
        title: "Wellhead pressure control",
        text: "A production well pad: wellheads, trees and the small-bore control lines around them.",
        source: "iMakerXR",
        slug: "wellhead-pressure-control",
      },
      {
        id: "5HNreOfr7Uk",
        title: "Chemical processing",
        text: "A tour of an ethylene plant, where process lines, sampling and instrumentation run at pressure.",
        source: "Mitsui Chemicals Group",
        slug: "chemical-processing",
      },
    ],
  },
  {
    heading: "In use in hydrogen, energy and research",
    clips: [
      {
        id: "-vgIIs0CGqw",
        title: "Hydrogen refuelling",
        text: "Filling a fuel cell car at 700 bar (H70), the pressure class of HIFLUX's KS-certified hydrogen valves.",
        source: "Toyota USA",
        slug: "hydrogen-refuelling",
      },
      {
        id: "ZQzg5hPeGi0",
        title: "Power generation",
        text: "Inside a combined cycle power plant: gas and steam turbines, and the high-temperature lines between them.",
        source: "EDF",
        slug: "power-generation",
      },
      {
        id: "1DXvuhUnXeA",
        title: "Research and testing",
        text: "TÜV SÜD's hydrogen test laboratory, where components are pressure-cycled and leak tested.",
        source: "TÜV SÜD",
        slug: "research-and-testing",
      },
    ],
  },
];

// Two "in focus" blocks: text panel beside a video, alternating sides.
const FOCUS = [
  {
    heading: "Hydrogen in focus",
    video: { id: "1JTkWeB9Z6E", title: "How a hydrogen fuelling station works", source: "ReneEnergy" },
    blocks: [
      {
        h: "700 bar means zero tolerance for leaks",
        t: "A hydrogen station compresses, stores, cools and dispenses gas at up to 900 bar. Every joint between the compressor and the nozzle has to stay tight through constant pressure cycling and temperatures down to −40 °C.",
      },
      {
        h: "HIFLUX components for your station",
        t: "Cold-formed 316 stainless valves and cone and thread fittings with metal-to-metal seals, including KS-certified H70 manual valves (certificate KGS-23-0003). No elastomers to permeate, harden or blow out.",
      },
    ],
    href: `/news/${guideSlug("hydrogen-refuelling")}`,
  },
  {
    heading: "Process industry in focus",
    video: { id: "I3ELnek14LI", title: "Petrochemical plant process animation", source: "Luxxion" },
    blocks: [
      {
        h: "High pressure in the process industry",
        t: "Reactor feeds, chemical injection, sampling and analyser lines all carry aggressive media at pressure. Fittings must hold through thermal cycling and vibration, and stay serviceable during shutdowns.",
      },
      {
        h: "HIFLUX components for your plant",
        t: "Needle, check and relief valves, manifold blocks and cone and thread fittings in 316 stainless, with Hastelloy, Inconel and titanium available where the media demands it.",
      },
    ],
    href: `/news/${guideSlug("chemical-processing")}`,
  },
];
const VIDEO_COUNT = VIDEO_GROUPS.reduce((n, g) => n + g.clips.length, 0) + FOCUS.length;

// Wider list of where high-pressure valves and fittings are used. Entries
// with a slug jump to that application further down this page.
const INDUSTRIES: [string, string?][][] = [
  [
    ["Hydrogen refuelling stations", "hydrogen-refuelling"],
    ["Fuel cell and electrolyser test benches"],
    ["Oil and gas wellheads", "wellhead-pressure-control"],
    ["Chemical injection skids"],
    ["Petrochemical plants and refineries", "chemical-processing"],
    ["Offshore platforms"],
  ],
  [
    ["Power stations and steam lines", "power-generation"],
    ["University and R&D laboratories", "research-and-testing"],
    ["Hydraulic and pressure test rigs"],
    ["Waterjet cutting"],
    ["Autoclaves and pressure vessels"],
    ["Supercritical CO₂ extraction"],
  ],
];
const HN = "https://pblol2.blob.core.windows.net/hiflux/hiflux-net";
const INDUSTRY_PHOTOS = [
  { src: `${HN}/feature/test-rig-manifold.jpg`, alt: "HIFLUX manifold blocks and tubing on a high-pressure rig" },
  { src: `${HN}/lab/lab-test-03.jpg`, alt: "High-pressure test equipment in a laboratory" },
];
const CAPS_HEADING = {
  textAlign: "center",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase !important",
  fontSize: { xs: "1.25rem", md: "1.7rem" },
  lineHeight: 1.25,
} as const;

export default function ApplicationsIndexPage() {
  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff" }}>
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
          poster="/applications/hero-refinery.jpg"
          src="/applications/hero-refinery.mp4"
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

      {/* Video cards, grouped by sector */}
      {VIDEO_GROUPS.map((g) => (
        <Box key={g.heading} component="section" sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 6, md: 10 } }}>
          <Typography component="h2" sx={CAPS_HEADING}>
            {g.heading}
          </Typography>
          <Box
            sx={{
              mt: { xs: 3, md: 5 },
              display: "grid",
              gap: { xs: 2, md: 2.5 },
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: `repeat(${g.clips.length}, 1fr)` },
            }}
          >
            {g.clips.map((c) => (
              <Box key={c.id} id={`video-${c.slug}`} sx={{ scrollMarginTop: 110, display: "flex", flexDirection: "column", bgcolor: PANEL_BLUE, borderRadius: RADIUS, overflow: "hidden" }}>
                <YouTubeVideo id={c.id} title={c.title} />
                <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", px: { xs: 2, md: 3 }, py: { xs: 2.25, md: 3 } }}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.1rem", md: "1.25rem" }, lineHeight: 1.25 }}>
                    {c.title}
                  </Typography>
                  <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: "0.95rem", lineHeight: 1.55 }}>{c.text}</Typography>
                  <Box sx={{ mt: "auto", pt: 1.75, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 1.5 }}>
                    <Box
                      component="a"
                      href={`#${c.slug}`}
                      sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: BLUE, fontWeight: 600, fontSize: "0.9rem", textDecoration: "none", "&:hover .go": { transform: "translateX(4px)" } }}
                    >
                      Recommended components
                      <ArrowForwardIcon className="go" sx={{ fontSize: 16, transition: "transform 0.2s ease" }} />
                    </Box>
                    <Typography component="span" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>
                      Video: {c.source}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      ))}

      {/* "In focus" blocks: grey text panel beside a video, alternating sides */}
      {FOCUS.map((f, i) => (
        <Box key={f.heading} component="section" sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 6, md: 10 } }}>
          <Typography component="h2" sx={CAPS_HEADING}>
            {f.heading}
          </Typography>
          <Box
            sx={{
              mt: { xs: 3, md: 5 },
              display: "grid",
              gap: { xs: 2, md: 2.5 },
              gridTemplateColumns: { xs: "1fr", md: i % 2 ? "1.6fr 1fr" : "1fr 1.6fr" },
              alignItems: "center",
            }}
          >
            <Box sx={{ order: { md: i % 2 ? 2 : 1 } }}>
              <Box sx={{ boxShadow: "0 18px 44px rgba(15,40,70,0.14)", borderRadius: RADIUS }}>
                <YouTubeVideo id={f.video.id} title={f.video.title} />
              </Box>
              <Typography sx={{ mt: 1.25, textAlign: "center", color: "text.secondary", fontSize: "0.85rem" }}>
                {f.video.title} · Video: {f.video.source}
              </Typography>
            </Box>
            <Box sx={{ order: { md: i % 2 ? 1 : 2 }, bgcolor: GREY_BG, borderRadius: RADIUS, borderLeft: `4px solid ${BLUE}`, px: { xs: 2.5, md: 5 }, py: { xs: 3, md: 5 } }}>
              {f.blocks.map((b, n) => (
                <Box key={b.h} sx={{ mt: n ? { xs: 3, md: 4 } : 0 }}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.15rem", md: "1.35rem" }, lineHeight: 1.25 }}>
                    {b.h}
                  </Typography>
                  <Typography sx={{ mt: 1, color: "text.secondary", fontSize: { xs: "0.97rem", md: "1.02rem" }, lineHeight: 1.7 }}>{b.t}</Typography>
                </Box>
              ))}
              <Box sx={{ mt: 3 }}>
                <Link href={f.href} style={{ textDecoration: "none" }}>
                  <Box component="span" sx={solidButtonSx}>
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                    Read the full guide
                  </Box>
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>
      ))}

      {/* Lead-in to the five application sections */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 7, md: 11 }, pb: { xs: 1, md: 2 } }}>
        <Typography component="h2" sx={CAPS_HEADING}>
          Our five applications in detail
        </Typography>
      </Box>

      {/* One block per application: a photo band (the whole photo on a soft,
          blurred copy of itself), a white panel overlapping the band's lower
          edge (alternating sides), then the recommended components as cards. */}
      {APPLICATIONS.map((app, i) => {
        const Icon = ICONS[app.slug] ?? ScienceOutlinedIcon;
        const photo = APP_PHOTOS[app.slug];
        const v = APP_VISUALS[app.slug];
        const flip = i % 2 === 1;
        const parts = components(app).slice(0, 6);
        const src = photo?.src ?? v?.image ?? "";
        return (
          <Box
            key={app.slug}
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

                <Box
                  sx={{
                    position: { xs: "relative", md: "absolute" },
                    top: { md: "50%" },
                    transform: { md: "translateY(-50%)" },
                    [flip ? "left" : "right"]: { md: 0 },
                    width: { xs: "auto", md: "46%" },
                    mx: { xs: 1.5, md: 0 },
                    mt: { xs: -4, md: 0 },
                    bgcolor: "#fff",
                    borderTop: `4px solid ${BLUE}`,
                    borderRadius: RADIUS,
                    boxShadow: "0 22px 54px rgba(15,40,70,0.16)",
                    p: { xs: 2.5, md: 4.5 },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Icon sx={{ fontSize: 22, color: BLUE }} />
                    <Typography sx={{ ...EYEBROW, color: BLUE }}>
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(APPLICATIONS.length).padStart(2, "0")}
                    </Typography>
                  </Box>
                  <Typography
                    component="h2"
                    sx={{
                      mt: 1,
                      fontWeight: 700,
                      fontSize: { xs: "1.8rem", md: "2.4rem" },
                      lineHeight: 1.08,
                    }}
                  >
                    {app.h1}
                  </Typography>
                  <Box aria-hidden sx={{ display: "flex", gap: 0.75, mt: 1.5 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 4,
                        bgcolor: BLUE,
                        borderRadius: "2px",
                      }}
                    />
                    <Box
                      sx={{
                        width: 12,
                        height: 4,
                        bgcolor: "#9CC9EA",
                        borderRadius: "2px",
                      }}
                    />
                  </Box>
                  <Typography
                    sx={{
                      mt: 2,
                      color: "text.secondary",
                      fontSize: { xs: "1rem", md: "1.04rem" },
                      lineHeight: 1.75,
                    }}
                  >
                    {app.intro[0]}
                  </Typography>
                  {v && (
                    <Box
                      sx={{
                        mt: 3,
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        bgcolor: PANEL_BLUE,
                        borderRadius: RADIUS,
                        py: 1.75,
                      }}
                    >
                      {v.facts.map((f, n) => (
                        <Box
                          key={f.label}
                          sx={{
                            px: { xs: 1.25, md: 2 },
                            borderLeft: n
                              ? "1px solid rgba(0,83,155,0.15)"
                              : "none",
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: { xs: "1rem", md: "1.3rem" },
                              lineHeight: 1.1,
                              color: BLUE,
                            }}
                          >
                            {f.value}
                          </Typography>
                          <Typography
                            sx={{
                              mt: 0.4,
                              fontSize: { xs: "0.74rem", md: "0.84rem" },
                              color: "text.secondary",
                              lineHeight: 1.35,
                            }}
                          >
                            {f.label}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              </Box>

              {/* Recommended components */}
              {parts.length > 0 && (
                <Box sx={{ mt: { xs: 4, md: 6 } }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                      gap: 2,
                      mb: 2.5,
                    }}
                  >
                    <Typography
                      component="h3"
                      sx={{
                        ...EYEBROW,
                        fontSize: "0.8rem",
                        color: "text.primary",
                      }}
                    >
                      Recommended HIFLUX components
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                      <Link
                        href={`/news/${guideSlug(app.slug)}`}
                        style={{ textDecoration: "none" }}
                      >
                        <Box component="span" sx={solidButtonSx}>
                          <ArrowForwardIcon sx={{ fontSize: 18 }} />
                          Read the full guide
                        </Box>
                      </Link>
                      <Link href="/contact" style={{ textDecoration: "none" }}>
                        <Box
                          component="span"
                          sx={{ ...outlineButtonSx, bgcolor: "#fff" }}
                        >
                          {app.closing.heading}
                        </Box>
                      </Link>
                    </Box>
                  </Box>
                  <Box
                    component="ul"
                    sx={{
                      listStyle: "none",
                      m: 0,
                      p: 0,
                      display: "grid",
                      gap: { xs: 1.25, md: 2 },
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "1fr 1fr",
                        lg: "repeat(3, 1fr)",
                      },
                    }}
                  >
                    {parts.map(([name, use], n) => {
                      const href = linkFor(name);
                      const card = (
                        <Box
                          sx={{
                            height: "100%",
                            display: "flex",
                            gap: 2,
                            p: { xs: 2, md: 2.5 },
                            bgcolor: flip ? "#fff" : GREY_BG,
                            border: `1px solid ${LINE}`,
                            borderLeft: `3px solid ${href ? BLUE : "#9CC9EA"}`,
                            borderRadius: RADIUS,
                            transition:
                              "background-color 0.2s ease, box-shadow 0.2s ease",
                            ...(href && {
                              "&:hover": {
                                bgcolor: PANEL_BLUE,
                                boxShadow: "0 10px 24px rgba(0,83,155,0.1)",
                              },
                              "&:hover .go": { transform: "translateX(4px)" },
                            }),
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: 700,
                              fontSize: "1.3rem",
                              lineHeight: 1,
                              color: "#9CC9EA",
                              minWidth: 28,
                            }}
                          >
                            {String(n + 1).padStart(2, "0")}
                          </Typography>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: "1.02rem",
                                lineHeight: 1.3,
                                color: "text.primary",
                              }}
                            >
                              {name}
                            </Typography>
                            <Typography
                              sx={{
                                mt: 0.5,
                                fontSize: "0.9rem",
                                lineHeight: 1.5,
                                color: "text.secondary",
                              }}
                            >
                              {use}
                            </Typography>
                            {href && (
                              <Box
                                sx={{
                                  mt: 1.25,
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 0.5,
                                  color: BLUE,
                                  fontWeight: 600,
                                  fontSize: "0.88rem",
                                }}
                              >
                                View range
                                <ArrowForwardIcon
                                  className="go"
                                  sx={{
                                    fontSize: 16,
                                    transition: "transform 0.2s ease",
                                  }}
                                />
                              </Box>
                            )}
                          </Box>
                        </Box>
                      );
                      return (
                        <Box key={name} component="li">
                          {href ? (
                            <Link
                              href={href}
                              style={{
                                textDecoration: "none",
                                display: "block",
                                height: "100%",
                              }}
                            >
                              {card}
                            </Link>
                          ) : (
                            card
                          )}
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        );
      })}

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

      {/* Not sure: light panel with the details we need to quote */}
      <Box
        component="section"
        sx={{
          bgcolor: PANEL_BLUE,
          py: { xs: 6, md: 9 },
          borderTop: `1px solid ${LINE}`,
        }}
      >
        <Box
          sx={{
            maxWidth: CONTENT_MAX,
            mx: "auto",
            px: { xs: 2, md: 4 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
            gap: { xs: 4, md: 8 },
            alignItems: "center",
          }}
        >
          <Box>
            <Typography sx={{ ...EYEBROW, color: BLUE }}>
              Need help choosing?
            </Typography>
            <Typography
              component="h2"
              sx={{
                mt: 1,
                fontWeight: 700,
                fontSize: { xs: "1.8rem", md: "2.4rem" },
                lineHeight: 1.1,
              }}
            >
              Not sure which components your duty needs?
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                color: "text.secondary",
                fontSize: { xs: "1rem", md: "1.05rem" },
                lineHeight: 1.7,
              }}
            >
              Send us these details and we will come back with the HIFLUX part
              numbers, a price and the documentation.
            </Typography>
            <Box sx={{ mt: 3, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
              <Link href={"/contact"} style={{ textDecoration: "none" }}>
                <Box component="span" sx={solidButtonSx}>
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  Discuss your application
                </Box>
              </Link>
              <Box
                component="a"
                href={CATALOGUE}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ...outlineButtonSx, bgcolor: "#fff" }}
              >
                Download the catalogue
              </Box>
            </Box>
          </Box>
          <Box>
            <Typography sx={{ ...EYEBROW, color: "text.secondary" }}>
              What to send us
            </Typography>
            <Box component="ol" sx={{ m: 0, mt: 1.5, p: 0, listStyle: "none" }}>
              {CHECKLIST.map((t, n) => (
                <Box
                  key={t}
                  component="li"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    py: 1.4,
                    borderTop: n ? "1px solid rgba(0,83,155,0.15)" : "none",
                  }}
                >
                  <CheckCircleOutlineIcon sx={{ fontSize: 22, color: BLUE, flexShrink: 0 }} />
                  <Typography sx={{ fontSize: { xs: "1rem", md: "1.05rem" }, color: "text.primary" }}>
                    {t}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      <ApplicationsFaq items={FAQ} />

      {/* Photo credits required by the CC BY licence */}
      <Box sx={{ bgcolor: GREY_BG, pb: 4 }}>
        <Typography
          sx={{
            px: 2,
            textAlign: "center",
            color: "text.secondary",
            fontSize: "0.72rem",
            lineHeight: 1.6,
          }}
        >
          Videos are by third parties and shown for illustration only; no endorsement is implied. Header film: Pexels. Photos: Wikimedia
          Commons —{" "}
          {Object.values(APP_PHOTOS)
            .filter((p) => p.credit)
            .map((p, n, arr) => (
              <Box component="span" key={p.src}>
                <Box
                  component="a"
                  href={p.creditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "inherit" }}
                >
                  {p.credit}
                </Box>
                {n < arr.length - 1 ? "; " : ""}
              </Box>
            ))}
          .
        </Typography>
      </Box>
    </Box>
  );
}
