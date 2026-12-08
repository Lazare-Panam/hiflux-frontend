"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { COMPANY } from "@/app/Common/company";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { BLUE, BLUE_DARK, GREY_BG, LINE, PANEL_BLUE } from "@/app/Landing/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import SwipeRail from "@/app/products/components/sections/SwipeRail";
import { EYEBROW } from "@/app/products/components/sections/PageHero";
import { B, CEO_QUOTE, CLIENTS, CORE_VALUES, EQUIPMENT, EXPOS, EXPO_PHOTOS, FACTORY_PHOTOS, HERO_FACTS, LAB_PHOTOS, PATENTS, PROCESS, PROFILE, SOURCE, TIMELINE } from "./data";

const CARD = {
  bgcolor: "#fff",
  border: `1px solid ${LINE}`,
  borderRadius: "6px",
} as const;
const iconBox = (size = 44) =>
  ({
    width: size,
    height: size,
    flexShrink: 0,
    borderRadius: "8px",
    display: "grid",
    placeItems: "center",
    bgcolor: "rgba(0,114,188,0.08)",
    color: BLUE,
  }) as const;

/* ------------------------------------------------------------------ Hero */

/**
 * Full-width banner: the first 27 seconds of HIFLUX's own introduction film
 * (up to the finished HIFLUX logo), muted and looping, fading into a dark blue
 * band that holds the title and breadcrumbs. The film has subtitles burned into
 * its bottom fifth, which the crop hides. The full film with sound plays in the
 * video section further down (#hiflux-film).
 */
/** Dark blue under the film; the film fades into it. */
const BAND = "#08182A";

export function AboutHero() {
  return (
    <Box component="section" sx={{ position: "relative" }}>
      <Box sx={{ bgcolor: BAND }}>
        {/* The film, shown whole down to the subtitle strip: the video box is
            125% of this area's height and pinned to the top, so the bottom
            fifth (subtitles) is cut off and the film's own titles stay central. */}
        <Box sx={{ position: "relative", overflow: "hidden", height: { xs: 260, sm: 340, md: "min(45vw, 640px)" } }}>
          <Box
            component="video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            src="https://pblol2.blob.core.windows.net/hiflux/hiflux-intro-27s.mp4"
            sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "125%", objectFit: "cover", objectPosition: "center 45%" }}
          />
          <Box aria-hidden sx={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(8,24,42,0) 68%, ${BAND} 100%)` }} />
        </Box>

        <Wide sx={{ position: "relative", mt: { xs: -3, md: -6 }, pb: { xs: 4, md: 12 } }}>
          <Box sx={{ color: "#fff" }}>
            <Typography sx={{ ...EYEBROW, color: "rgba(255,255,255,0.85)" }}>Authorised Distributor Of HIFLUX Co., Ltd.</Typography>
            <Typography component="h1" sx={{ mt: 1, fontSize: { xs: "2rem", md: "3.2rem" }, fontWeight: 700, lineHeight: 1.05 }}>
              About Hiflux UK
            </Typography>
            <Box sx={{ mt: 1.5 }}>
              <PageBreadcrumbs tone="light" items={[{ label: "About Us" }]} />
            </Box>
          </Box>
        </Wide>
      </Box>

      {/* Figures, overlapping into the next section */}
      <Wide
        sx={{
          position: { md: "absolute" },
          left: 0,
          right: 0,
          bottom: { md: -56 },
          zIndex: 2,
          pb: { xs: 3, md: 0 },
        }}
      >
        <Box
          sx={{
            ...CARD,
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
            boxShadow: "0 18px 44px rgba(0,40,90,0.12)",
            overflow: "hidden",
          }}
        >
          {HERO_FACTS.map((f, i) => (
            <Box
              key={f.label}
              sx={{
                px: { xs: 2, md: 3.5 },
                py: { xs: 2, md: 2.75 },
                borderLeft: { md: i ? `1px solid ${LINE}` : 0 },
                borderTop: { xs: i > 1 ? `1px solid ${LINE}` : 0, md: 0 },
                borderRight: {
                  xs: i % 2 === 0 ? `1px solid ${LINE}` : 0,
                  md: 0,
                },
              }}
            >
              <Box
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "1.5rem", md: "2.1rem" },
                  color: BLUE,
                  lineHeight: 1.1,
                }}
              >
                {f.value}
              </Box>
              <Box
                sx={{
                  mt: 0.5,
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                  color: "text.secondary",
                }}
              >
                {f.label}
              </Box>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}

/* ------------------------------------------------------- Two companies */

export function TwoCompanies() {
  const cards = [
    {
      tag: "The Manufacturer",
      name: "HIFLUX Co., Ltd.",
      place: "Daejeon, South Korea",
      points: ["Designs, machines, assembles and tests every product", "Holds the patents and certifications (ISO, KS, KC, CE)", "R&D centre focused on ultra-high pressure"],
      photo: {
        src: `${B}/feature/hiflux-hq-building-wide.jpg`,
        alt: "HIFLUX headquarters and factory in Daedeok Techno Valley, Daejeon",
        pos: "center 35%",
      },
      href: SOURCE,
      cta: "Visit hiflux.net",
      external: true,
    },
    {
      tag: "The UK Distributor",
      name: "Hiflux UK",
      place: "Bicester, Oxfordshire, UK",
      points: ["Technical answers in UK hours, from enquiry to delivery", "Part numbers, prices and quotes against your specification", "Catalogues and certificates when you need them"],
      photo: {
        src: "https://pblol2.blob.core.windows.net/hiflux/Homepage/consulting-headset.jpg",
        alt: "Hiflux UK technical support answering a customer enquiry",
        pos: "center 30%",
      },
      href: "/contact",
      cta: "Contact Hiflux UK",
    },
  ];
  return (
    <Box component="section" sx={{ bgcolor: PANEL_BLUE, pt: { xs: 6, md: 14 }, pb: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader eyebrow="Who We Are" title="Two Companies, One Range" sub="HIFLUX makes the products. We make them easy to specify, price and buy in the UK." />
        <Box
          sx={{
            display: "grid",
            gap: { xs: 2, md: 3 },
            gridTemplateColumns: { xs: "1fr", md: "1fr auto 1fr" },
            alignItems: "stretch",
          }}
        >
          {cards.map((c, i) => (
            <Box key={c.name} sx={{ display: "contents" }}>
              {i === 1 && (
                <Box
                  aria-hidden
                  sx={{
                    display: { xs: "none", md: "grid" },
                    placeItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      bgcolor: "#fff",
                      border: `1px solid ${LINE}`,
                      display: "grid",
                      placeItems: "center",
                      color: BLUE,
                      boxShadow: "0 8px 20px rgba(0,40,90,0.08)",
                    }}
                  >
                    <ArrowForwardIcon />
                  </Box>
                </Box>
              )}
              <Box
                sx={{
                  ...CARD,
                  overflow: "hidden",
                  boxShadow: "0 10px 28px rgba(0,40,90,0.06)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    aspectRatio: "16 / 7",
                    borderBottom: `4px solid ${i ? BLUE : BLUE_DARK}`,
                  }}
                >
                  <Image src={c.photo.src} alt={c.photo.alt} fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: "cover", objectPosition: c.photo.pos }} />
                </Box>
                <Box
                  sx={{
                    p: { xs: 3, md: 4 },
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                  }}
                >
                  <Typography sx={{ ...EYEBROW, color: "text.secondary" }}>{c.tag}</Typography>
                  <Typography
                    sx={{
                      mt: 1,
                      fontWeight: 800,
                      fontSize: { xs: "1.5rem", md: "1.8rem" },
                      lineHeight: 1.15,
                    }}
                  >
                    {c.name}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 0.5,
                      color: BLUE,
                      fontWeight: 600,
                      fontSize: "0.95rem",
                    }}
                  >
                    {c.place}
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      listStyle: "none",
                      p: 0,
                      m: 0,
                      mt: 2.5,
                      display: "grid",
                      gap: 1.25,
                      flex: 1,
                    }}
                  >
                    {c.points.map((p) => (
                      <Box
                        component="li"
                        key={p}
                        sx={{
                          display: "flex",
                          gap: 1.25,
                          alignItems: "flex-start",
                          fontSize: "0.98rem",
                          lineHeight: 1.55,
                        }}
                      >
                        <CheckCircleIcon sx={{ fontSize: 20, color: BLUE, mt: "2px" }} />
                        {p}
                      </Box>
                    ))}
                  </Box>
                  <Box
                    component={c.external ? "a" : Link}
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    sx={{
                      mt: 3,
                      alignSelf: "flex-start",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      fontWeight: 700,
                      color: BLUE,
                      textDecoration: "none",
                      "&:hover svg": { transform: "translateX(3px)" },
                    }}
                  >
                    {c.cta} <ArrowForwardIcon sx={{ fontSize: 18, transition: "transform 0.2s ease" }} />
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}

/* --------------------------------------------------------- Manufacturer */

const VALUE_ICONS = {
  service: SupportAgentOutlinedIcon,
  quality: VerifiedOutlinedIcon,
  performance: SpeedOutlinedIcon,
} as const;

export function Manufacturer() {
  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 6, md: 10 } }}>
      <Wide>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 4, md: 7 },
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.1fr) minmax(0, 1fr)",
            },
            alignItems: "stretch",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <SectionHeader eyebrow="The Manufacturer" title="HIFLUX, The Future Of Ultra-High Pressure" />
            <Box
              sx={{
                display: "grid",
                gap: 2,
                color: "text.secondary",
                fontSize: "1.02rem",
                lineHeight: 1.8,
                mt: -1,
                mb: 4,
              }}
            >
              <Typography sx={{ fontSize: "inherit", lineHeight: "inherit" }}>
                When HIFLUX started in 2010, most high pressure design and manufacturing technology in Korea came from abroad. HIFLUX set out to build it at home, and through steady research and investment in its factory
                it now makes needle and check valves to a world-class standard.
              </Typography>
              <Typography sx={{ fontSize: "inherit", lineHeight: "inherit" }}>
                The range has grown to air operated valves, high and back pressure regulators, fittings, tubing and accessories, used in plants across many industries, and in hydrogen refuelling, where HIFLUX holds KS
                certification for its station valves.
              </Typography>
            </Box>

            {/* CEO quote */}
            <Box
              sx={{
                mt: "auto",
                position: "relative",
                p: { xs: 3, md: 3.5 },
                pl: { xs: 3, md: 9 },
                bgcolor: PANEL_BLUE,
                borderRadius: "6px",
                borderLeft: `4px solid ${BLUE}`,
              }}
            >
              <FormatQuoteRoundedIcon
                aria-hidden
                sx={{
                  display: { xs: "none", md: "block" },
                  position: "absolute",
                  left: 22,
                  top: 22,
                  fontSize: 44,
                  color: BLUE,
                  opacity: 0.35,
                }}
              />
              <Typography
                component="blockquote"
                sx={{
                  m: 0,
                  fontSize: { xs: "1.1rem", md: "1.3rem" },
                  fontWeight: 600,
                  lineHeight: 1.5,
                  color: "#0B2540",
                }}
              >
                “{CEO_QUOTE}”
              </Typography>
              <Typography sx={{ mt: 1.5, fontSize: "0.9rem", color: "text.secondary" }}>
                <Box component="strong" sx={{ color: "text.primary" }}>
                  Kim Hyeon Hyo
                </Box>
                , CEO, HIFLUX Co., Ltd.
              </Typography>
            </Box>
          </Box>

          {/* Company profile */}
          <Box
            sx={{
              ...CARD,
              overflow: "hidden",
              boxShadow: "0 14px 36px rgba(0,40,90,0.08)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                position: "relative",
                flex: { lg: 1 },
                minHeight: { xs: 0, lg: 220 },
                aspectRatio: { xs: "16 / 8", lg: "auto" },
              }}
            >
              <Image src={`${B}/feature/product-display-wide.jpg`} alt="HIFLUX valves and fittings on display" fill sizes="(max-width: 1200px) 100vw, 45vw" style={{ objectFit: "cover" }} />
            </Box>
            <Box component="dl" sx={{ m: 0, px: { xs: 2.5, md: 3.5 }, py: 1 }}>
              {PROFILE.map((r) => (
                <Box
                  key={r.label}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "180px 1fr" },
                    gap: { xs: 0.25, sm: 2 },
                    py: 1.5,
                    borderBottom: `1px solid ${LINE}`,
                    "&:last-of-type": { borderBottom: 0 },
                  }}
                >
                  <Box
                    component="dt"
                    sx={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: "text.secondary",
                    }}
                  >
                    {r.label}
                  </Box>
                  <Box component="dd" sx={{ m: 0, fontWeight: 600, fontSize: "0.98rem" }}>
                    {r.value}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Core values */}
        <Typography sx={{ ...EYEBROW, color: BLUE, mt: { xs: 6, md: 8 }, mb: 2 }}>HIFLUX Core Values</Typography>
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          }}
        >
          {CORE_VALUES.map((v, i) => {
            const Icon = VALUE_ICONS[v.key as keyof typeof VALUE_ICONS];
            return (
              <Box
                key={v.key}
                sx={{
                  ...CARD,
                  p: 3,
                  display: "flex",
                  gap: 2,
                  alignItems: "flex-start",
                  transition: "box-shadow 0.2s ease, transform 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 14px 32px rgba(0,40,90,0.10)",
                  },
                }}
              >
                <Box sx={iconBox(52)}>
                  <Icon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: "text.secondary",
                      letterSpacing: "0.1em",
                    }}
                  >
                    0{i + 1}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: "1.2rem" }}>{v.title}</Typography>
                  <Typography
                    sx={{
                      mt: 0.75,
                      color: "text.secondary",
                      fontSize: "0.93rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {v.text}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Wide>
    </Box>
  );
}

/* ------------------------------------------------------------- Timeline */

/** Hiflux's three tones (blue, warm, lavender), only as small accents. */
const TONES = [
  { ink: BLUE, from: "#0072BC", to: "#6FAEDC" },
  { ink: "#B8661F", from: "#C9772E", to: "#EBB27A" },
  { ink: "#5E52B0", from: "#6F63C2", to: "#ADA3E6" },
];

export function Timeline() {
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const last = TIMELINE.length - 1;

  const itemLeft = (i: number) => (track.current?.children[i] as HTMLElement | undefined)?.offsetLeft ?? 0;
  const goTo = (i: number) =>
    track.current?.scrollTo({
      left: itemLeft(Math.max(0, Math.min(last, i))) - itemLeft(0),
      behavior: "smooth",
    });
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    // At the far end the last cards can't reach the left edge: count them as reached.
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setActive(last);
    const x = el.scrollLeft + itemLeft(0);
    let i = 0;
    while (i < last && itemLeft(i + 1) <= x + 20) i++;
    setActive(i);
  };

  const arrowSx = {
    width: 44,
    height: 44,
    borderRadius: "50%",
    border: `1px solid ${LINE}`,
    bgcolor: "#fff",
    color: BLUE,
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
    "&:hover": { bgcolor: BLUE, color: "#fff", borderColor: BLUE },
    "&:disabled": {
      opacity: 0.35,
      cursor: "default",
      bgcolor: "#fff",
      color: BLUE,
      borderColor: LINE,
    },
  } as const;

  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Our History"
          title="16 Years Of High Pressure"
          sub="From a Daejeon start-up to a certified hydrogen company with a UK arm: milestones from HIFLUX's history."
          aside={
            <Box sx={{ display: "flex", gap: 1 }}>
              <Box component="button" type="button" aria-label="Earlier" disabled={active === 0} onClick={() => goTo(active - 1)} sx={arrowSx}>
                <ChevronLeftIcon />
              </Box>
              <Box component="button" type="button" aria-label="Later" disabled={active === last} onClick={() => goTo(active + 1)} sx={arrowSx}>
                <ChevronRightIcon />
              </Box>
            </Box>
          }
        />

        <Box
          ref={track}
          component="ol"
          onScroll={onScroll}
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            pb: 1.5,
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: {
              xs: "85%",
              sm: "calc((100% - 24px) / 2)",
              md: "calc((100% - 48px) / 3)",
              xl: "calc((100% - 72px) / 4)",
            },
            columnGap: 3,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {TIMELINE.map((t, i) => {
            const tone = TONES[i % 3];
            return (
              <Box component="li" key={t.year} sx={{ scrollSnapAlign: "start", display: "flex" }}>
                <Box
                  sx={{
                    ...CARD,
                    flex: 1,
                    position: "relative",
                    overflow: "hidden",
                    p: { xs: 2.5, md: 3 },
                    borderTop: `4px solid ${tone.from}`,
                    boxShadow: "0 10px 28px rgba(0,40,90,0.06)",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: 2,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: { xs: "2.6rem", md: "3rem" },
                        fontWeight: 800,
                        lineHeight: 1,
                        letterSpacing: "-0.02em",
                        background: `linear-gradient(180deg, ${tone.from} 0%, ${tone.to} 100%)`,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      {t.year}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        fontWeight: 800,
                        letterSpacing: "0.12em",
                        color: "text.secondary",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")}
                    </Typography>
                  </Box>
                  <Typography
                    component="h3"
                    sx={{
                      mt: 1.5,
                      fontWeight: 800,
                      fontSize: "1.12rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {t.title}
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      listStyle: "none",
                      m: 0,
                      mt: 1.25,
                      p: 0,
                      color: "text.secondary",
                      fontSize: "0.92rem",
                      lineHeight: 1.6,
                      "& li": { position: "relative", pl: 2 },
                      "& li + li": { mt: 0.6 },
                      "& li::before": {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        top: "0.65em",
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: tone.from,
                        opacity: 0.7,
                      },
                    }}
                  >
                    {t.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Progress rail: one stop per year, filled up to the card in view */}
        <Box
          sx={{
            position: "relative",
            height: { xs: 30, md: 44 },
            mt: { xs: 3, md: 4 },
            mx: 1,
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 7,
              height: 3,
              borderRadius: 2,
              bgcolor: "rgba(0,114,188,0.12)",
            }}
          />
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              left: 0,
              top: 7,
              height: 3,
              borderRadius: 2,
              width: `${(active / last) * 100}%`,
              bgcolor: BLUE,
              transition: "width 0.4s ease",
            }}
          />
          {TIMELINE.map((t, i) => {
            const reached = i <= active;
            return (
              <Box
                key={t.year}
                component="button"
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${t.year}`}
                aria-current={i === active ? "step" : undefined}
                sx={{
                  position: "absolute",
                  top: 0,
                  left: `${(i / last) * 100}%`,
                  transform: "translateX(-50%)",
                  p: 0,
                  border: 0,
                  bgcolor: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.75,
                }}
              >
                <Box
                  sx={{
                    width: 17,
                    height: 17,
                    borderRadius: "50%",
                    bgcolor: reached ? BLUE : "#fff",
                    border: `2px solid ${reached ? BLUE : "rgba(0,114,188,0.3)"}`,
                    boxShadow: i === active ? "0 0 0 5px rgba(0,114,188,0.15)" : "none",
                    transition: "all 0.25s ease",
                  }}
                />
                <Box
                  component="span"
                  sx={{
                    display: {
                      xs: i === active ? "block" : "none",
                      md: "block",
                    },
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: i === active ? BLUE : reached ? "text.primary" : "text.secondary",
                  }}
                >
                  {t.year}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Wide>
    </Box>
  );
}

/* ------------------------------------------------------- Factory & process */

const PROCESS_ICONS = {
  design: DesignServicesOutlinedIcon,
  material: Inventory2OutlinedIcon,
  machining: PrecisionManufacturingOutlinedIcon,
  assembly: FactCheckOutlinedIcon,
  sales: HandshakeOutlinedIcon,
} as const;

export function Factory() {
  return (
    <Box component="section" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Made In Daejeon"
          title="From Design To Dispatch, Under One Roof"
          sub="HIFLUX designs, machines, assembles and inspects in its own factory in Daedeok Techno Valley. Five teams take every order from drawing to delivery."
        />

        {/* Process */}
        <Box
          component="ol"
          sx={{
            listStyle: "none",
            p: 0,
            m: 0,
            display: "grid",
            gap: { xs: 1.5, md: 0 },
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(5, 1fr)",
            },
            position: "relative",
          }}
        >
          <Box
            aria-hidden
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              top: 31,
              left: "10%",
              right: "10%",
              height: 2,
              background: `repeating-linear-gradient(90deg, ${BLUE} 0 8px, transparent 8px 14px)`,
              opacity: 0.35,
            }}
          />
          {PROCESS.map((p, i) => {
            const Icon = PROCESS_ICONS[p.key as keyof typeof PROCESS_ICONS];
            return (
              <Box
                component="li"
                key={p.key}
                sx={{
                  position: "relative",
                  textAlign: { md: "center" },
                  px: { md: 2 },
                  display: { xs: "flex", md: "block" },
                  gap: 2,
                  alignItems: "flex-start",
                }}
              >
                <Box
                  sx={{
                    mx: { md: "auto" },
                    width: 64,
                    height: 64,
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: "#fff",
                    border: `2px solid ${BLUE}`,
                    color: BLUE,
                    display: "grid",
                    placeItems: "center",
                    position: "relative",
                    boxShadow: "0 8px 20px rgba(0,40,90,0.10)",
                  }}
                >
                  <Icon sx={{ fontSize: 28 }} />
                  <Box
                    sx={{
                      position: "absolute",
                      top: -6,
                      right: -6,
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      bgcolor: BLUE,
                      color: "#fff",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {i + 1}
                  </Box>
                </Box>
                <Box>
                  <Typography sx={{ mt: { md: 2 }, fontWeight: 800, fontSize: "1.05rem" }}>{p.title}</Typography>
                  <Typography
                    sx={{
                      mt: 0.5,
                      color: "text.secondary",
                      fontSize: "0.88rem",
                      lineHeight: 1.55,
                    }}
                  >
                    {p.text}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Factory photos + equipment */}
        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            display: "grid",
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.6fr) minmax(0, 1fr)",
            },
            alignItems: "stretch",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gap: 1.5,
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
              },
            }}
          >
            {FACTORY_PHOTOS.map((src) => (
              <Box
                key={src}
                sx={{
                  position: "relative",
                  aspectRatio: "4 / 3",
                  borderRadius: "6px",
                  overflow: "hidden",
                  bgcolor: GREY_BG,
                  "& img": { transition: "transform 0.5s ease" },
                  "&:hover img": { transform: "scale(1.06)" },
                }}
              >
                <Image src={src} alt="Machining and finishing equipment in the HIFLUX factory" fill sizes="(max-width: 600px) 50vw, 20vw" style={{ objectFit: "cover" }} />
              </Box>
            ))}
          </Box>
          <Box
            sx={{
              ...CARD,
              p: { xs: 2.5, md: 3.5 },
              bgcolor: "#fff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography sx={{ fontWeight: 800, fontSize: "1.2rem" }}>In The Factory</Typography>
            <Typography
              sx={{
                mt: 0.75,
                color: "text.secondary",
                fontSize: "0.92rem",
                lineHeight: 1.6,
              }}
            >
              Equipment HIFLUX lists for its Daejeon plant.
            </Typography>
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                m: 0,
                mt: 2,
                p: 0,
                flex: 1,
                display: "grid",
                columnGap: 3,
                gridAutoRows: { lg: "1fr" },
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
              }}
            >
              {EQUIPMENT.map((e) => (
                <Box
                  component="li"
                  key={e}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    py: 1.1,
                    borderBottom: `1px solid ${LINE}`,
                    fontSize: "0.92rem",
                    color: "text.primary",
                  }}
                >
                  <PrecisionManufacturingOutlinedIcon aria-hidden sx={{ fontSize: 18, color: BLUE, opacity: 0.8 }} />
                  {e}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Wide>
    </Box>
  );
}

/* ------------------------------------------------------------- R&D */

/** What each R&D photo shows (LAB_PHOTOS order) and what it checks. */
const LAB_KIT = [
  { name: "Pressure Test Bench", text: "Valves and fittings pressure tested before they ship" },
  { name: "Contour Measuring", text: "Checks cone and thread profiles against the drawing" },
  { name: "Coordinate Measuring", text: "3D measurement of machined bodies to tight tolerances" },
  { name: "Helium Leak Detector", text: "Finds leaks far too small to see under water" },
];

export function Research() {
  const patents = [...PATENTS].sort((x, y) => Number(y.year) - Number(x.year));
  const years = PATENTS.map((p) => Number(p.year));
  const stats = [
    { value: "2014", label: "R&D Centre Founded" },
    { value: String(PATENTS.length), label: "Patents Shown Below" },
    { value: `${Math.min(...years)}–${Math.max(...years)}`, label: "Years Granted" },
  ];
  return (
    <Box component="section" sx={{ bgcolor: PANEL_BLUE, py: { xs: 6, md: 10 } }}>
      <Wide>
        {/* Header and figures */}
        <Box sx={{ display: "grid", gap: { xs: 3, md: 6 }, gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.25fr) minmax(0, 1fr)" }, alignItems: "end" }}>
          <SectionHeader
            eyebrow="R&D Centre"
            title="Research That Ends Up In The Product"
            sub="HIFLUX's research institute, set up in 2014, works on localising core ultra-high pressure technology and keeps improving existing products. Its patents cover valves we sell today."
          />
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", bgcolor: "#fff", borderRadius: "8px", border: `1px solid ${LINE}`, mb: { lg: 4 }, overflow: "hidden" }}>
            {stats.map((st, i) => (
              <Box key={st.label} sx={{ px: { xs: 1.5, md: 2.5 }, py: { xs: 1.75, md: 2.25 }, borderLeft: i ? `1px solid ${LINE}` : 0 }}>
                <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.25rem", md: "1.6rem" }, color: BLUE, lineHeight: 1.1, whiteSpace: "nowrap" }}>{st.value}</Typography>
                <Typography sx={{ mt: 0.5, fontSize: { xs: "0.72rem", md: "0.8rem" }, fontWeight: 600, color: "text.secondary", lineHeight: 1.3 }}>{st.label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Test and measuring equipment */}
        <SwipeRail cardWidth="72%" sx={{ mt: { xs: 1, md: 2 }, display: "grid", gap: 2, gridTemplateColumns: { sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" } }}>
          {LAB_PHOTOS.map((src, i) => (
            <Box
              key={src}
              sx={{
                bgcolor: "#fff",
                borderRadius: "8px",
                border: `1px solid ${LINE}`,
                overflow: "hidden",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                "&:hover": { transform: "translateY(-4px)", boxShadow: "0 14px 30px rgba(0,40,90,0.10)" },
              }}
            >
              <Box sx={{ position: "relative", aspectRatio: "4 / 3", m: 1.5, mb: 0, borderRadius: "6px", bgcolor: "#fff" }}>
                <Image src={src} alt={`${LAB_KIT[i]?.name ?? "Test equipment"} in the HIFLUX R&D centre`} fill sizes="(max-width: 600px) 72vw, (max-width: 1200px) 50vw, 25vw" style={{ objectFit: "contain", padding: "10px" }} />
              </Box>
              <Box sx={{ px: 2.25, pt: 1.5, pb: 2.25, borderTop: `1px solid ${LINE}`, mt: 1.5 }}>
                <Typography sx={{ fontWeight: 800, fontSize: "0.98rem", color: "#0B2540" }}>{LAB_KIT[i]?.name}</Typography>
                <Typography sx={{ mt: 0.4, fontSize: "0.84rem", color: "text.secondary", lineHeight: 1.5 }}>{LAB_KIT[i]?.text}</Typography>
              </Box>
            </Box>
          ))}
        </SwipeRail>

        {/* Patents */}
        <Box sx={{ mt: { xs: 5, md: 7 }, display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
          <Typography sx={{ ...EYEBROW, color: BLUE, whiteSpace: "nowrap" }}>Selected Patents</Typography>
          <Box sx={{ flex: 1, height: "1px", bgcolor: "rgba(0,83,155,0.18)" }} />
        </Box>
        <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" } }}>
          {patents.map((p) => (
            <Box
              component="li"
              key={p.no}
              sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                p: { xs: 2.25, md: 2.75 },
                bgcolor: "#fff",
                borderRadius: "8px",
                border: `1px solid ${LINE}`,
                overflow: "hidden",
                transition: "border-color 0.2s ease, transform 0.2s ease",
                "&::before": { content: '""', position: "absolute", left: 0, top: 0, bottom: 0, width: 3, bgcolor: BLUE },
                "&:hover": { borderColor: BLUE, transform: "translateY(-3px)" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                <Box sx={{ px: 1.1, py: 0.35, borderRadius: "999px", bgcolor: "rgba(0,83,155,0.08)", color: BLUE, fontWeight: 800, fontSize: "0.8rem" }}>{p.year}</Box>
                <VerifiedOutlinedIcon sx={{ fontSize: 20, color: "rgba(0,83,155,0.45)" }} />
              </Box>
              <Typography sx={{ mt: 1.5, fontWeight: 700, fontSize: "1rem", lineHeight: 1.4, color: "#0B2540", flex: 1 }}>{p.title}</Typography>
              <Typography className="no-caps" sx={{ mt: 1.5, pt: 1.25, borderTop: `1px dashed ${LINE}`, fontSize: "0.78rem", color: "text.secondary", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
                Korean patent No. {p.no}
              </Typography>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}

/* --------------------------------------------------- Clients & network */

const CLIENT_ICONS = [FactoryOutlinedIcon, ScienceOutlinedIcon, SchoolOutlinedIcon];

/** One group of HIFLUX customers as a slow, endless row of names (paused on
 *  hover; a plain wrapped list for people who turn motion off). */
function ClientRow({ names, reverse, seconds }: { names: string[]; reverse?: boolean; seconds: number }) {
  // One "half" is the list repeated until it is wider than a wide screen; the
  // row is two halves and slides by one half, so the loop has no seam.
  const times = Math.max(1, Math.ceil(14 / names.length));
  const half = Array.from({ length: times }, () => names).flat();
  const loop = [...half, ...half];
  const chip = (n: string, k: string) => (
    <Box
      key={k}
      component="li"
      sx={{
        flexShrink: 0,
        px: { xs: 2, md: 2.5 },
        py: { xs: 1, md: 1.25 },
        borderRadius: "999px",
        bgcolor: "#fff",
        border: `1px solid ${LINE}`,
        boxShadow: "0 4px 12px rgba(0,40,90,0.05)",
        fontWeight: 600,
        fontSize: { xs: "0.9rem", md: "1rem" },
        whiteSpace: "nowrap",
      }}
    >
      {n}
    </Box>
  );
  return (
    <Box
      sx={{
        overflow: "hidden",
        maskImage: "linear-gradient(90deg, transparent 0, #000 6%, #000 94%, transparent 100%)",
        "&:hover ul": { animationPlayState: "paused" },
      }}
    >
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          py: 0.75,
          display: "flex",
          gap: 1.5,
          width: "max-content",
          "@keyframes aboutMarquee": { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
          animation: `aboutMarquee ${seconds}s linear infinite ${reverse ? "reverse" : "normal"}`,
          "@media (prefers-reduced-motion: reduce)": { animation: "none", width: "auto", flexWrap: "wrap" },
        }}
      >
        {names.map((n) => chip(n, n))}
        {/* Repeats for the loop (short lists repeated so the row stays full); hidden from screen readers. */}
        {Array.from({ length: loop.length - names.length }, (_, i) => (
          <Box key={`dup-${i}`} aria-hidden component="span" sx={{ display: "contents", "@media (prefers-reduced-motion: reduce)": { display: "none" } }}>
            {chip(loop[names.length + i], `d-${i}`)}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/** A flag in a ring with a name under it: one end of the Korea to UK band. */
function FlagEnd({ flag, name, place, big }: { flag: string; name: string; place: string; big?: boolean }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", minWidth: 0 }}>
      <Box
        aria-hidden
        sx={{
          width: big ? { xs: 72, md: 96 } : { xs: 56, md: 72 },
          height: big ? { xs: 72, md: 96 } : { xs: 56, md: 72 },
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          fontSize: big ? { xs: "2.2rem", md: "3rem" } : { xs: "1.7rem", md: "2.2rem" },
          bgcolor: "#fff",
          border: `${big ? 3 : 2}px solid ${big ? BLUE : LINE}`,
          boxShadow: big ? "0 0 0 8px rgba(0,114,188,0.10)" : "none",
        }}
      >
        {flag}
      </Box>
      <Typography sx={{ mt: 1.25, fontWeight: 800, fontSize: big ? { xs: "1.05rem", md: "1.25rem" } : { xs: "0.95rem", md: "1.05rem" }, color: big ? BLUE : "text.primary" }}>{name}</Typography>
      <Typography sx={{ fontSize: "0.82rem", color: "text.secondary" }}>{place}</Typography>
    </Box>
  );
}

export function ClientsNetwork() {
  const total = CLIENTS.reduce((t, g) => t + g.names.length, 0);
  const facts = ["UK & EU Customers", `${COMPANY.legalName}, No. ${COMPANY.companyNumber}`, "Office In Bicester, Oxfordshire", "HEA & Hydrogen Scotland Member"];
  return (
    <Box component="section" sx={{ bgcolor: PANEL_BLUE, py: { xs: 6, md: 10 }, overflow: "hidden" }}>
      <Wide>
        <SectionHeader eyebrow="Trusted By" title="Who Uses HIFLUX" sub={`${total} of the companies, research institutes and universities HIFLUX lists as customers in Korea.`} />
      </Wide>

      {/* Customer names, one moving row per group, edge to edge */}
      <Box sx={{ display: "grid", gap: { xs: 2, md: 1.5 }, maxWidth: 1600, mx: "auto", px: { xs: 2, md: 4 } }}>
        {CLIENTS.map((g, gi) => {
          const Icon = CLIENT_ICONS[gi];
          return (
            <Box key={g.group} sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "230px minmax(0, 1fr)" }, alignItems: "center", gap: { xs: 0.75, md: 2 } }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                <Box sx={iconBox(40)}><Icon sx={{ fontSize: 21 }} /></Box>
                <Box sx={{ fontWeight: 800, fontSize: "1.5rem", color: BLUE, lineHeight: 1 }}>{g.names.length}</Box>
                <Box sx={{ fontWeight: 700, fontSize: "0.9rem", color: "text.secondary", letterSpacing: "0.04em" }}>{g.group}</Box>
              </Box>
              <ClientRow names={g.names} reverse={gi === 1} seconds={34 + gi * 6} />
            </Box>
          );
        })}
      </Box>

      {/* Same parts, supplied locally: the Korea to UK band */}
      <Wide sx={{ mt: { xs: 5, md: 7 } }}>
        <Box
          sx={{
            ...CARD,
            position: "relative",
            overflow: "hidden",
            p: { xs: 3, md: 5 },
            boxShadow: "0 18px 44px rgba(0,40,90,0.10)",
            background: "radial-gradient(90% 140% at 100% 0%, #E3EEF8 0%, #FFFFFF 60%)",
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.1fr) minmax(0, 1fr)" },
            gap: { xs: 4, md: 6 },
            alignItems: "center",
          }}
        >
          <Box>
            <Typography sx={{ ...EYEBROW, color: BLUE }}>Same Parts, Supplied Locally</Typography>
            <Typography sx={{ mt: 1, fontWeight: 800, fontSize: { xs: "1.5rem", md: "2.1rem" }, lineHeight: 1.15, color: "#0B2540" }}>
              Working On A Similar Project In The UK Or EU?
            </Typography>
            <Typography sx={{ mt: 1.5, fontSize: { xs: "0.95rem", md: "1.02rem" }, color: "text.secondary", lineHeight: 1.7, maxWidth: 560 }}>
              HIFLUX makes every part in Korea. Hiflux UK supplies the same valves, fittings and tubing these labs and plants use, with quotes, delivery and engineering support from the UK.
            </Typography>
            <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 1.25 }}>
              <Box
                component={Link}
                href="/contact"
                sx={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 1, px: 2.75, py: 1.35, borderRadius: "6px", bgcolor: BLUE, color: "#fff", fontWeight: 700, fontSize: "0.95rem", textDecoration: "none", whiteSpace: "nowrap", transition: "background-color 0.2s ease", "&:hover": { bgcolor: BLUE_DARK } }}
              >
                Talk To An Engineer <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Box>
              <Box
                component={Link}
                href="/products"
                sx={{ display: "inline-flex", alignItems: "center", justifyContent: "center", px: 2.75, py: 1.35, borderRadius: "6px", border: `1px solid ${BLUE}`, color: BLUE, bgcolor: "#fff", fontWeight: 700, fontSize: "0.95rem", textDecoration: "none", whiteSpace: "nowrap", "&:hover": { bgcolor: "#F3F7FB" } }}
              >
                Browse Products
              </Box>
            </Box>
          </Box>

          <Box>
            {/* Korea -> UK, with a dot travelling along the line */}
            <Box sx={{ display: "grid", gridTemplateColumns: "auto minmax(0, 1fr) auto", alignItems: "center", gap: { xs: 1.5, md: 2 } }}>
              <FlagEnd flag="🇰🇷" name="HIFLUX" place="Makes · Daejeon" />
              <Box aria-hidden sx={{ position: "relative", height: 2, mb: 6, background: `repeating-linear-gradient(90deg, ${BLUE} 0 8px, transparent 8px 14px)`, opacity: 0.7 }}>
                <Box
                  sx={{
                    position: "absolute",
                    top: -4,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: BLUE,
                    boxShadow: "0 0 0 4px rgba(0,114,188,0.18)",
                    "@keyframes aboutShip": { from: { left: 0 }, to: { left: "calc(100% - 10px)" } },
                    animation: "aboutShip 3.2s ease-in-out infinite",
                    "@media (prefers-reduced-motion: reduce)": { animation: "none", left: "calc(50% - 5px)" },
                  }}
                />
              </Box>
              <FlagEnd flag="🇬🇧" name="Hiflux UK" place="Supplies · Bicester" big />
            </Box>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, mt: 3, display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" }, gap: 1 }}>
              {facts.map((f) => (
                <Box key={f} component="li" sx={{ display: "flex", gap: 1, alignItems: "flex-start", fontSize: "0.9rem", fontWeight: 600, lineHeight: 1.45 }}>
                  <CheckCircleIcon sx={{ fontSize: 18, color: BLUE, mt: "1px", flexShrink: 0 }} />
                  {f}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Wide>
    </Box>
  );
}

/* --------------------------------------------------------- Exhibitions */

export function Exhibitions() {
  return (
    <Box component="section" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader eyebrow="On The Road" title="Meet HIFLUX At Industry Shows" sub="HIFLUX exhibits every year in Korea and abroad, from hydrogen and nano-tech shows to valve conferences." />
        <Box
          sx={{
            display: "grid",
            gap: 1.5,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "2fr 1fr 1fr",
            },
            gridAutoRows: { xs: 220, md: 240 },
          }}
        >
          {EXPO_PHOTOS.map((p, i) => (
            <Box
              key={p.src}
              sx={{
                position: "relative",
                borderRadius: "6px",
                overflow: "hidden",
                bgcolor: "#dfe6ee",
                gridRow: { lg: i === 0 ? "span 2" : undefined },
                gridColumn: {
                  sm: i === 0 ? "span 2" : undefined,
                  lg: i === 3 ? "span 2" : i === 0 ? "auto" : undefined,
                },
                "& img": { transition: "transform 0.5s ease" },
                "&:hover img": { transform: "scale(1.04)" },
              }}
            >
              <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(max-width: 1200px) 100vw, 50vw" : "(max-width: 600px) 100vw, 25vw"} style={{ objectFit: "cover", objectPosition: "center 30%" }} />
            </Box>
          ))}
        </Box>
        <Box
          sx={{
            mt: 3,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            columnGap: 1.5,
            rowGap: 0.5,
          }}
        >
          <Typography
            component="span"
            sx={{
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: "text.secondary",
              mr: 0.5,
            }}
          >
            Shows Include
          </Typography>
          {EXPOS.map((e, i) => (
            <Box component="span" key={e} sx={{ fontSize: "0.92rem", fontWeight: 600, color: "#0B2540" }}>
              {e}
              {i < EXPOS.length - 1 && (
                <Box component="span" aria-hidden sx={{ ml: 1.5, color: BLUE, opacity: 0.5 }}>
                  ·
                </Box>
              )}
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}

/* ----------------------------------------------------- Our role in the UK */

/* ------------------------------------------------------ Hiflux UK proof */

type Proof = { title: string; text: React.ReactNode; link?: { label: string; href: string; external?: boolean } } & ({ icon: typeof PlaceOutlinedIcon; logo?: never } | { logo: string; icon?: never });

/** Things anyone can check about Hiflux UK: the company record, VAT,
 *  office, memberships and how to reach us. Only facts already stated
 *  elsewhere on the site (footer, contact, memberships pages). */
const UK_PROOF: Proof[] = [
  {
    icon: AccountBalanceOutlinedIcon,
    title: "Registered In England & Wales",
    text: `${COMPANY.legalName}, company number ${COMPANY.companyNumber}. Look us up on the public register.`,
    link: { label: "Check On Companies House", href: `https://find-and-update.company-information.service.gov.uk/company/${COMPANY.companyNumber}`, external: true },
  },
  {
    icon: ReceiptLongOutlinedIcon,
    title: "UK VAT Registered",
    text: `VAT number ${COMPANY.vatDisplay}. Prices are shown online in pounds for every model.`,
    link: { label: "Browse Prices", href: "/products" },
  },
  {
    icon: PlaceOutlinedIcon,
    title: "Office In Bicester, Oxfordshire",
    text: `${COMPANY.office.street}, ${COMPANY.office.locality} ${COMPANY.office.postcode}. Registered office: ${COMPANY.registeredOffice}.`,
    link: { label: "Contact Us", href: "/contact" },
  },
  {
    logo: "https://pblol2.blob.core.windows.net/hiflux/logos/hea-logo.png",
    title: "Hydrogen Energy Association Member",
    text: "Listed in the HEA member directory for 2026–27, and welcomed by the HEA as a new member.",
    link: { label: "See Our HEA Membership", href: "/memberships/hea" },
  },
  {
    logo: "https://pblol2.blob.core.windows.net/hiflux/logos/hydrogen-scotland-logo.png",
    title: "Hydrogen Scotland Member",
    text: "A member for 2026–27 of the membership body for Scotland's hydrogen sector.",
    link: { label: "See Our Membership", href: "/memberships/hydrogen-scotland" },
  },
  {
    icon: PhoneInTalkOutlinedIcon,
    title: "A UK Number That Answers",
    text: (
      <>
        Call +44 7369 243459 or email <span className="no-caps">sales@hiflux.uk.com</span>. We usually reply within one working day.
      </>
    ),
    link: { label: "Send An Enquiry", href: "/contact" },
  },
];

export function UkProof() {
  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Hiflux UK"
          title="A UK Company You Can Check"
          sub="HIFLUX makes the products in Korea. Hiflux UK is the British company that sells and supports them here, and everything below can be checked."
        />
        <SwipeRail cardWidth="80%" sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" } }}>
          {UK_PROOF.map((p) => (
            <Box
              key={p.title}
              sx={{
                ...CARD,
                p: 3,
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
                "&:hover": { transform: "translateY(-3px)", boxShadow: "0 14px 32px rgba(0,40,90,0.10)" },
              }}
            >
              <Box sx={{ height: 48, display: "flex", alignItems: "center" }}>
                {p.logo ? (
                  <Image src={p.logo} alt="" width={120} height={48} style={{ objectFit: "contain", objectPosition: "left center", height: 44, width: "auto" }} />
                ) : (
                  p.icon && <Box sx={iconBox(48)}><p.icon /></Box>
                )}
              </Box>
              <Typography sx={{ mt: 2, fontWeight: 800, fontSize: "1.08rem" }}>{p.title}</Typography>
              <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: "0.93rem", lineHeight: 1.6, flex: 1 }}>{p.text}</Typography>
              {p.link && (
                <Box
                  component={p.link.external ? "a" : Link}
                  href={p.link.href}
                  {...(p.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  sx={{
                    mt: 2,
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.6,
                    fontWeight: 700,
                    fontSize: "0.92rem",
                    color: BLUE,
                    textDecoration: "none",
                    "&:hover .arr": { transform: "translateX(3px)" },
                  }}
                >
                  {p.link.label}
                  {p.link.external ? <OpenInNewIcon sx={{ fontSize: 16 }} /> : <ArrowForwardIcon className="arr" sx={{ fontSize: 17, transition: "transform 0.2s ease" }} />}
                </Box>
              )}
            </Box>
          ))}
        </SwipeRail>
      </Wide>
    </Box>
  );
}

const ROLE = [
  {
    icon: SupportAgentOutlinedIcon,
    title: "Technical Enquiries",
    text: "A UK contact who answers the technical question in UK working hours, with no time-zone gap mid-conversation.",
  },
  {
    icon: TuneOutlinedIcon,
    title: "Product Selection",
    text: "Matching your application to a part number: pressure rating, orifice, stem, port type and material.",
  },
  {
    icon: FactCheckOutlinedIcon,
    title: "Specification & BOM Review",
    text: "A second pair of eyes before you order: we check part numbers and flag mismatches.",
  },
  {
    icon: RequestQuoteOutlinedIcon,
    title: "Formal Quotations",
    text: "Written and itemised, against your specification.",
  },
  {
    icon: DescriptionOutlinedIcon,
    title: "Documents On Request",
    text: "Catalogues, dimensions, port types and certificates, sent when you need them.",
  },
  {
    icon: LocalShippingOutlinedIcon,
    title: "Orders & After-Sales",
    text: "One named contact from enquiry to delivery, and afterwards.",
  },
];

export function RoleInUk() {
  return (
    <Box component="section" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Why Work With Us"
          title="Our Role In The UK"
          sub="Most of the work happens before the order. Engineers bring a pressure, a medium and a port type; buyers bring a part number to price or a bill of materials to check."
        />
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
          }}
        >
          {ROLE.map((r, i) => (
            <Box
              key={r.title}
              sx={{
                ...CARD,
                p: 3,
                position: "relative",
                overflow: "hidden",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 14px 32px rgba(0,40,90,0.10)",
                },
                "&:hover .ic": { bgcolor: BLUE, color: "#fff" },
              }}
            >
              <Typography
                aria-hidden
                sx={{
                  position: "absolute",
                  right: 16,
                  top: 8,
                  fontSize: "3.2rem",
                  fontWeight: 800,
                  color: "rgba(0,114,188,0.08)",
                  lineHeight: 1,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </Typography>
              <Box className="ic" sx={{ ...iconBox(48), transition: "all 0.2s ease" }}>
                <r.icon />
              </Box>
              <Typography sx={{ mt: 2, fontWeight: 800, fontSize: "1.08rem" }}>{r.title}</Typography>
              <Typography
                sx={{
                  mt: 0.75,
                  color: "text.secondary",
                  fontSize: "0.93rem",
                  lineHeight: 1.6,
                }}
              >
                {r.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}
