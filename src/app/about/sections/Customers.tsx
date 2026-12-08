"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import { COMPANY } from "@/app/Common/company";
import { BLUE, BLUE_DARK, LINE, PANEL_BLUE } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import { CLIENTS } from "../data";
import { CARD, iconBox } from "./styles";
import { EYEBROW } from "@/app/products/components/sections/PageHero";

/**
 * "Who Uses HIFLUX": HIFLUX's customers in Korea as slowly moving rows of
 * names, then the "Working On A Similar Project In The UK Or EU?" band that
 * shows HIFLUX (Korea) supplying Hiflux UK.
 * Data: CLIENTS in ../data.ts; company details from @/app/Common/company.
 */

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

export function Customers() {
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
