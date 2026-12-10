"use client";

/**
 * Products panel for categories whose types open a configurator (valves,
 * fittings, tubing, unions):
 *
 *   ┌──────────┬──────────────────────────────┬──────────────┐
 *   │ By Type  │ hovered type:                │ Applications │
 *   │ (list)   │  "By ..." rows │ featured    │ Guides       │
 *   │          │  Configure btn │ card        │              │
 *   ├──────────┴──────────────────────────────┴──────────────┤
 *   │                 View All ... →                          │
 *   └─────────────────────────────────────────────────────────┘
 *
 * Hovering a type on the left swaps the middle. Each "By ..." row opens the
 * configurator at that step (?focus=...). Data from /api/menu-pressures.
 */
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import type { MegaMenuColumn } from "../navData";
import { LINE, contentFade, headingSx } from "./styles";
import { useMenuEntries } from "./menuData";
import HoverRow from "./HoverRow";
import ShopByRows from "./ShopByRows";
import TypePhoto from "./TypePhoto";
import ConfigureButton from "./ConfigureButton";
import FeaturedCard from "./FeaturedCard";
import SideColumn from "./SideColumn";
import ViewAllLink from "./ViewAllLink";

type Props = {
  column: MegaMenuColumn;
  onNavigate?: () => void;
};

export default function ShopByPanel({ column, onNavigate }: Props) {
  const items = column.items;

  // Which type on the left is hovered (starts with the first one).
  const [active, setActive] = useState(0);
  const item = items[active] ?? items[0];

  const { data, isLoading } = useMenuEntries();
  const entry = data?.[item.href];
  const groups = entry?.groups ?? [];

  // A type with nothing to choose (one model, e.g. Thread Lubricant): just a
  // large photo in place of the "By ..." rows and the featured card, and
  // "View" rather than "Configure".
  const single = !!entry && !isLoading && !groups.length;

  // The "View All" link goes in the bottom bar; every other resource goes in the
  // right-hand column: the hovered type's own guides and catalogue first, then
  // the category-wide ones (guides, full e-catalogue).
  const viewAll = column.resources?.find((g) => g.heading === "View All")?.links[0];
  const resources = [...(item.resources ?? []), ...(column.resources ?? []).filter((g) => g.heading !== "View All").flatMap((g) => g.links)];

  return (
    <Box sx={{ animation: `${contentFade} 0.15s ease-out` }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "240px minmax(0, 1fr) 260px", minHeight: 380 }}>
        {/* Left: the list of types */}
        <Box sx={{ px: 3, py: 3.5, bgcolor: "#F7FAFC", borderRight: `1px solid ${LINE}` }}>
          <Typography sx={{ ...headingSx, borderBottom: "none", pb: 0, mb: 1.5, px: 1.5 }}>By Type</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
            {items.map((it, i) => (
              <HoverRow key={it.href + it.label} href={it.href} label={it.label} on={i === active} onHover={() => setActive(i)} onNavigate={onNavigate} />
            ))}
          </Box>
        </Box>

        {/* Middle: the hovered type. key={item.href} makes it fade in again
            each time a different type is hovered. */}
        <Box key={item.href} sx={{ px: 4, py: 3.5, minWidth: 0, display: "grid", gridTemplateColumns: single ? "minmax(0, 1fr)" : "minmax(0, 1fr) 230px", columnGap: 4, animation: `${contentFade} 0.15s ease-out` }}>
          <Box sx={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
            <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "text.secondary" }}>
              {column.heading}
            </Typography>
            <Typography sx={{ fontWeight: 800, fontSize: "1.45rem", lineHeight: 1.2, mt: 0.5, mb: 2 }}>{item.label}</Typography>

            {single ? (
              <TypePhoto href={item.href} label={item.label} image={entry?.image} onNavigate={onNavigate} />
            ) : (
              <ShopByRows groups={groups} isLoading={isLoading} onNavigate={onNavigate} />
            )}

            {/* This type's configurator (none for a type spread over several
                pages, e.g. Safety Valve, whose link has a "#"). */}
            {!item.href.includes("#") && (
              <ConfigureButton href={item.href} text={`${single ? "View" : "Configure"} ${item.label}`} onNavigate={onNavigate} />
            )}
          </Box>

          {!single && <FeaturedCard href={item.href} label={item.label} entry={entry} onNavigate={onNavigate} />}
        </Box>

        {/* Right: applications and guides */}
        <SideColumn applications={column.applications} resources={resources} onNavigate={onNavigate} />
      </Box>

      {viewAll && <ViewAllLink link={viewAll} onNavigate={onNavigate} />}
    </Box>
  );
}
