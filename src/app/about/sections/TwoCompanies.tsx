"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { BLUE, BLUE_DARK, LINE, PANEL_BLUE } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import { B, SOURCE } from "../data";
import { CARD } from "./styles";
import { EYEBROW } from "@/app/products/components/sections/PageHero";

/**
 * "Two Companies, One Range": HIFLUX (the Korean manufacturer) and
 * Hiflux UK (us), side by side as two cards with a photo and three points each.
 */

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
