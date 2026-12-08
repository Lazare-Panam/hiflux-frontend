"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import Wide from "../../../shared/Wide";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { BLUE, CONTENT_MAX, LINE, StudioBackdrop, StudioGroup, outlineButtonSx, solidButtonSx } from "@/app/Common/ui";
import { EYEBROW } from "../../../shared/PageHero";

/** Share of the content width (after the gap) taken by the text column: 1 / (1 + 1.3); the photo gets more. */
const TEXT_SHARE = 1 / 2.3;

/** Start of the second (narrower) grid column inside Wide: side margin + 32px
 *  padding + the text column's share of the content width + the 48px gap. */
const COL2 = `((100% - min(100%, ${CONTENT_MAX}px)) / 2 + 32px + (min(100%, ${CONTENT_MAX}px) - 112px) * ${TEXT_SHARE} + 48px)`;
/** How far in the slanted edge starts at the top. */
const SLANT = 120;

const sceneSx = {
  display: { xs: "none", md: "block" },
  position: "absolute",
  top: 0,
  bottom: 0,
  right: 0,
  overflow: "hidden",
  clipPath: `polygon(${SLANT}px 0, 100% 0, 100% 100%, 0 100%)`,
} as const;

export type HeroStat = { value: string; label: string };
export type HeroAction = { label: string; href: string };

/**
 * Category banner. Text on the left (breadcrumbs, eyebrow, h1, intro, buttons,
 * trust points); on desktop the studio scene runs from the middle to the right
 * edge of the screen, with the figures in a white card floating on it. On
 * mobile the scene sits under the text and the figures card below it.
 */
export default function SplitHero({
  crumbs,
  eyebrow,
  title,
  text,
  photos,
  tag,
  actions,
  stats,
  points = [],
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  /** Up to three product photos for the scene. */
  photos: string[];
  /** Blue tag on the scene, e.g. "Up To 100,000 Psi". */
  tag?: string;
  /** First is the solid button, second the outline one. */
  actions: HeroAction[];
  stats: HeroStat[];
  /** Short trust points under the buttons, each with a tick. */
  points?: string[];
}) {
  const statsCard = stats.length > 0 && (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))`,
        bgcolor: "#fff",
        borderRadius: "6px",
        border: `1px solid ${LINE}`,
        boxShadow: "0 18px 44px rgba(0,40,90,0.14)",
        overflow: "hidden",
      }}
    >
      {stats.map((s, i) => (
        <Box key={s.label} sx={{ px: { xs: 1.5, md: 2, lg: 3 }, py: { xs: 1.75, md: 2.25 }, borderLeft: i ? `1px solid ${LINE}` : 0 }}>
          <Box sx={{ fontWeight: 800, fontSize: { xs: "1.3rem", md: "1.4rem", lg: "1.75rem" }, color: BLUE, lineHeight: 1.1 }}>{s.value}</Box>
          <Box sx={{ mt: 0.5, fontSize: { xs: "0.75rem", md: "0.82rem" }, color: "text.secondary", lineHeight: 1.3 }}>{s.label}</Box>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #F5F8FC 0%, #FFFFFF 100%)", borderBottom: `1px solid ${LINE}` }}>
      {/* Desktop scene: from the second column to the right edge of the screen,
          its left side cut on a slant, with a thin blue stripe along the cut. */}
      <Box aria-hidden sx={{ ...sceneSx, left: `calc(${COL2} - 14px)`, bgcolor: BLUE, opacity: 0.9 }} />
      <Box sx={{ ...sceneSx, left: `calc(${COL2})` }}>
        {/* Same backdrop under the slant, products shifted clear of the cut. */}
        <StudioBackdrop palette="warm" horizon={58} />
        <Box sx={{ position: "absolute", top: 0, bottom: 0, right: 0, left: SLANT, maskImage: "linear-gradient(to right, transparent, #000 40px)", WebkitMaskImage: "linear-gradient(to right, transparent, #000 40px)" }}>
          <StudioGroup srcs={photos} tone={1} palette="warm" height="100%" tag={tag} sizes="45vw" />
        </Box>
        {statsCard && <Box sx={{ position: "absolute", left: SLANT + 8, right: 28, bottom: 28, maxWidth: 560 }}>{statsCard}</Box>}
      </Box>

      <Wide sx={{ position: "relative", pt: { xs: 2.5, md: 3 }, pb: { xs: 4, md: 8 } }}>
        <Box sx={{ display: "grid", gap: { xs: 3, md: 6 }, gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.3fr)" }, minHeight: { md: 560 } }}>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <PageBreadcrumbs tone="dark" items={crumbs} />
            <Box sx={{ my: "auto", pt: { xs: 2.5, md: 5 } }}>
              <Typography sx={{ ...EYEBROW, color: BLUE }}>{eyebrow}</Typography>
              <Typography component="h1" sx={{ mt: 1.25, fontSize: { xs: "1.7rem", sm: "2.1rem", md: "3rem" }, fontWeight: 700, lineHeight: 1.12 }}>
                {title}
              </Typography>
              <Box aria-hidden sx={{ width: 56, height: 4, bgcolor: BLUE, borderRadius: "2px", mt: { xs: 1.75, md: 2.25 } }} />
              {text && (
                <Typography sx={{ mt: { xs: 1.75, md: 2.25 }, color: "text.primary", opacity: 0.78, fontSize: { xs: "0.95rem", md: "1.1rem" }, lineHeight: { xs: 1.6, md: 1.7 }, maxWidth: 620 }}>
                  {text}
                </Typography>
              )}
              <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1fr 1fr", flexWrap: "wrap", gap: { xs: 1, sm: 1.5 }, mt: { xs: 2.75, md: 3.5 } }}>
                {actions.map((a, i) => (
                  <Box
                    key={a.href}
                    component={Link}
                    href={a.href}
                    sx={[i === 0 ? solidButtonSx : outlineButtonSx, { "@media (max-width: 599.95px)": { justifyContent: "center", px: 1, fontSize: "0.9rem", whiteSpace: "nowrap" } }]}
                  >
                    {a.label}
                    {i === 0 && <ArrowForwardIcon sx={{ fontSize: 18 }} />}
                  </Box>
                ))}
              </Box>
              {points.length > 0 && (
                <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, mt: { xs: 2.25, md: 3 }, display: "flex", flexWrap: "wrap", columnGap: { xs: 2, md: 3 }, rowGap: 1 }}>
                  {points.map((p) => (
                    <Box component="li" key={p} sx={{ display: "flex", alignItems: "center", gap: 0.75, fontSize: { xs: "0.82rem", md: "0.9rem" }, fontWeight: 600, color: "text.primary" }}>
                      <CheckCircleIcon sx={{ fontSize: 18, color: BLUE }} />
                      {p}
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>

          {/* Mobile scene and figures, in the flow. */}
          <Box sx={{ display: { xs: "block", md: "none" } }}>
            <Box sx={{ borderRadius: "6px", overflow: "hidden", border: `1px solid ${LINE}` }}>
              <StudioGroup srcs={photos} tone={1} palette="warm" height={{ xs: 220, sm: 340 }} tag={tag} sizes="90vw" />
            </Box>
            {statsCard && <Box sx={{ mt: -3, mx: 1.5, position: "relative" }}>{statsCard}</Box>}
          </Box>
        </Box>
      </Wide>
    </Box>
  );
}
