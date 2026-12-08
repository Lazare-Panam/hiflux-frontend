"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@emotion/react";
import Link from "next/link";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import type { MegaMenuColumn, MegaMenuItem, NavLink, NavSubItem } from "./navData";

// Content swap inside the panel (another tab or type): opacity only, over the
// panel's white background, so the page behind never shows through.
const contentFade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeDown = keyframes`
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
`;

const LINE = "rgba(0,0,0,0.1)";

function LinkColumn({
  heading,
  links,
  onNavigate,
}: {
  heading: string;
  links: NavLink[];
  onNavigate?: () => void;
}) {
  return (
    <Box>
      <Typography
        sx={{
          color: "primary.main",
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          pb: 1.5,
          mb: 1.5,
          borderBottom: `1px solid ${LINE}`,
        }}
      >
        {heading}
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {links.map((link) => (
          <Box
            key={link.href + link.label}
            component={link.external ? "a" : Link}
            href={link.href}
            onClick={onNavigate}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            sx={{
              py: 0.85,
              fontSize: "0.95rem",
              color: "text.primary",
              textDecoration: "none",
              transition: "color 0.15s ease, transform 0.15s ease",
              "&:hover": { color: "primary.main", transform: "translateX(3px)" },
            }}
          >
            {link.label}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/**
 * "By Type" column for categories whose types have sub-types (e.g. Safety Valve →
 * Relief Valve, Safety Head, Rupture Disc). Only for sub-types that live on other
 * pages; options the series configurator already offers are not repeated here.
 */
function TypeGroupsColumn({ items, onNavigate }: { items: MegaMenuItem[]; onNavigate?: () => void }) {
  return (
    <Box>
      <Typography
        sx={{
          color: "primary.main",
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          pb: 1.5,
          mb: 1.5,
          borderBottom: `1px solid ${LINE}`,
        }}
      >
        By Type
      </Typography>
      <Box>
        {items.map((it) => (
          <Box key={it.href + it.label} sx={{ pb: it.subItems?.length ? 1 : 0 }}>
            <Box
              component={Link}
              href={it.href}
              onClick={onNavigate}
              sx={{
                display: "inline-block",
                py: 0.85,
                fontSize: "0.95rem",
                color: "text.primary",
                textDecoration: "none",
                transition: "color 0.15s ease, transform 0.15s ease",
                "&:hover": { color: "primary.main", transform: "translateX(3px)" },
              }}
            >
              {it.label}
            </Box>
            {!!it.subItems?.length && (
              <Box sx={{ display: "flex", flexDirection: "column", pl: 1.5, borderLeft: `2px solid ${LINE}` }}>
                {it.subItems.map((s) => (
                  <Box
                    key={s.href + s.label}
                    component={Link}
                    href={s.href}
                    onClick={onNavigate}
                    sx={{
                      py: 0.4,
                      fontSize: "0.85rem",
                      color: "text.secondary",
                      textDecoration: "none",
                      transition: "color 0.15s ease, transform 0.15s ease",
                      "&:hover": { color: "primary.main", transform: "translateX(3px)" },
                    }}
                  >
                    {s.label}
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

const BLUE = "#0072BC";
const headingSx = {
  color: "primary.main",
  fontSize: "0.72rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  pb: 1.5,
  mb: 1.5,
  borderBottom: `1px solid ${LINE}`,
} as const;

type MenuGroup = { name: string; href: string; summary: string; links: NavSubItem[] };

const groupTitle = (name: string) => `By ${name.replace(/ Rating$/, "")}`;

type MenuEntry = {
  image: string | null;
  models: number;
  maxPsi: number | null;
  groups: MenuGroup[];
  featured: { partNo: string; href: string; specs: string[] } | null;
};

const GROUP_ICON: [RegExp, typeof SpeedOutlinedIcon][] = [
  [/pressure/i, SpeedOutlinedIcon],
  [/size|length/i, StraightenOutlinedIcon],
  [/./, CategoryOutlinedIcon],
];
const iconFor = (name: string) => GROUP_ICON.find(([re]) => re.test(name))![1];

/**
 * Products panel for categories whose types open a configurator (valves):
 * types on the left; the hovered type's photo, headline rating and its three
 * ways in (By Pressure / By Type / By Size) in the middle; applications and
 * guides on the right; "view all" along the bottom. Each "By ..." row opens
 * the configurator at that step (?focus=...). Data from /api/menu-pressures.
 */
function ShopByPanel({ column, onNavigate }: { column: MegaMenuColumn; onNavigate?: () => void }) {
  const items = column.items;
  const [active, setActive] = useState(0);
  const { data, isLoading } = useQuery<Record<string, MenuEntry>>({
    queryKey: ["menu-shop-by"],
    queryFn: () => fetch("/api/menu-pressures").then((r) => r.json()),
    staleTime: 60 * 60 * 1000,
  });
  const item = items[active] ?? items[0];
  const entry = data?.[item.href];
  const groups = entry?.groups ?? [];
  // A type with nothing to choose (one model, e.g. Thread Lubricant): just a
  // large photo in place of the "By ..." rows and the featured card, and
  // "View" rather than "Configure".
  const single = !!entry && !isLoading && !groups.length;
  const viewAll = column.resources?.find((g) => g.heading === "View All")?.links[0];
  const resources = (column.resources ?? []).filter((g) => g.heading !== "View All").flatMap((g) => g.links.map((l) => ({ ...l, kind: g.heading })));

  return (
    <Box sx={{ animation: `${contentFade} 0.15s ease-out` }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "240px minmax(0, 1fr) 260px", minHeight: 380 }}>
        {/* Types */}
        <Box sx={{ px: 3, py: 3.5, bgcolor: "#F7FAFC", borderRight: `1px solid ${LINE}` }}>
          <Typography sx={{ ...headingSx, borderBottom: "none", pb: 0, mb: 1.5, px: 1.5 }}>By Type</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
            {items.map((it, i) => (
              <HoverRow key={it.href + it.label} href={it.href} label={it.label} on={i === active} onHover={() => setActive(i)} onNavigate={onNavigate} />
            ))}
          </Box>
        </Box>

        {/* Hovered type */}
        <Box key={item.href} sx={{ px: 4, py: 3.5, minWidth: 0, display: "grid", gridTemplateColumns: single ? "minmax(0, 1fr)" : "minmax(0, 1fr) 230px", columnGap: 4, animation: `${contentFade} 0.15s ease-out` }}>
          <Box sx={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
            <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "text.secondary" }}>
              {column.heading}
            </Typography>
            <Typography sx={{ fontWeight: 800, fontSize: "1.45rem", lineHeight: 1.2, mt: 0.5, mb: 2 }}>{item.label}</Typography>

            {single ? (
              <Box
                component={Link}
                href={item.href}
                onClick={onNavigate}
                sx={{
                  position: "relative",
                  display: "block",
                  height: 250,
                  borderRadius: "8px",
                  border: "1px solid #E3ECF5",
                  overflow: "hidden",
                  background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EEF4FA 65%, #E3ECF5 100%)",
                  "& img": { transition: "transform 0.35s ease" },
                  "&:hover": { borderColor: BLUE },
                  "&:hover img": { transform: "scale(1.04)" },
                }}
              >
                {entry?.image && <Image src={entry.image} alt={item.label} fill sizes="560px" style={{ objectFit: "contain", padding: 20, mixBlendMode: "multiply" }} />}
              </Box>
            ) : isLoading ? (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {[0, 1, 2].map((i) => <Box key={i} sx={{ height: 62, borderRadius: "6px", bgcolor: "rgba(0,0,0,0.04)" }} />)}
              </Box>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {groups.map((g) => {
                  const Icon = iconFor(g.name);
                  return (
                    <Box
                      key={g.name}
                      component={Link}
                      href={g.href}
                      onClick={onNavigate}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.75,
                        px: 1.5,
                        py: 1.1,
                        borderRadius: "6px",
                        border: "1px solid #E3ECF5",
                        color: "text.primary",
                        textDecoration: "none",
                        transition: "border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease",
                        "&:hover": { borderColor: BLUE, bgcolor: "rgba(0,114,188,0.04)", boxShadow: "0 6px 16px rgba(0,30,70,0.08)" },
                        "&:hover .icon": { bgcolor: BLUE, color: "#fff" },
                        "&:hover .go": { color: BLUE, transform: "translateX(3px)" },
                      }}
                    >
                      <Box className="icon" sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: "6px", display: "grid", placeItems: "center", bgcolor: "rgba(0,114,188,0.08)", color: BLUE, transition: "background-color 0.15s ease, color 0.15s ease" }}>
                        <Icon sx={{ fontSize: 21 }} />
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Box sx={{ fontWeight: 700, fontSize: "0.98rem", lineHeight: 1.3 }}>{g.links.length ? groupTitle(g.name) : g.name}</Box>
                        <Box sx={{ fontSize: "0.83rem", color: "text.secondary", lineHeight: 1.4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.summary}</Box>
                      </Box>
                      <ArrowForwardIcon className="go" sx={{ fontSize: 19, color: "text.disabled", flexShrink: 0, transition: "color 0.15s ease, transform 0.15s ease" }} />
                    </Box>
                  );
                })}
              </Box>
            )}


            {/* Solid button: this type's configurator (none for a type spread over several, e.g. Safety Valve). */}
            {!item.href.includes("#") && (
              <Box
                component={Link}
                href={item.href}
                onClick={onNavigate}
                sx={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  px: 2.25,
                  py: 1.1,
                  mt: 2.5,
                  borderRadius: "3px",
                  bgcolor: BLUE,
                  color: "#fff",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  boxShadow: "0 6px 14px rgba(0,114,188,0.25)",
                  transition: "background-color 0.15s ease",
                  "&:hover": { bgcolor: "#00539B" },
                  "&:hover svg": { transform: "translateX(3px)" },
                }}
              >
                {single ? "View" : "Configure"} {item.label}
                <ArrowForwardIcon sx={{ fontSize: 17, transition: "transform 0.15s ease" }} />
              </Box>
            )}
          </Box>

          {/* Featured model, like the product card in HIFLUX's shop menu */}
          {!single && (
          <Box
            component={Link}
            href={entry?.featured?.href ?? item.href}
            onClick={onNavigate}
            sx={{
              display: "flex",
              flexDirection: "column",
              borderRadius: "8px",
              border: "1px solid #E3ECF5",
              overflow: "hidden",
              color: "text.primary",
              textDecoration: "none",
              transition: "box-shadow 0.2s ease, border-color 0.2s ease",
              "& img": { transition: "transform 0.35s ease" },
              "&:hover": { borderColor: BLUE, boxShadow: "0 10px 24px rgba(0,30,70,0.10)" },
              "&:hover img": { transform: "scale(1.05)" },
              "&:hover .details": { color: BLUE },
            }}
          >
            <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 170, background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EEF4FA 70%, #E3ECF5 100%)" }}>
              {entry?.image ? (
                <Image src={entry.image} alt={item.label} width={150} height={150} style={{ objectFit: "contain", width: "auto", height: "auto", maxWidth: "88%", maxHeight: "85%", mixBlendMode: "multiply" }} />
              ) : (
                <Box sx={{ width: 110, height: 110, borderRadius: "50%", bgcolor: "rgba(0,114,188,0.06)" }} />
              )}
              {entry?.maxPsi && (
                <Box sx={{ position: "absolute", top: 10, left: 10, px: 1, py: 0.35, borderRadius: "3px", bgcolor: BLUE, color: "#fff", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.04em" }}>
                  Up To {entry.maxPsi.toLocaleString("en-GB")} Psi
                </Box>
              )}
            </Box>
            <Box sx={{ px: 2, py: 1.5, flex: 1, display: "flex", flexDirection: "column", bgcolor: "#fff" }}>
              {entry?.featured ? (
                <>
                  <Box sx={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "text.secondary" }}>Featured Model</Box>
                  <Box sx={{ fontWeight: 800, fontSize: "1.05rem", color: BLUE, mt: 0.25, mb: 0.75, textTransform: "none" }}>No. {entry.featured.partNo}</Box>
                  {entry.featured.specs.map((t) => (
                    <Box key={t} sx={{ fontSize: "0.8rem", color: "text.secondary", lineHeight: 1.55, textTransform: "none" }}>{t}</Box>
                  ))}
                </>
              ) : (
                <Box sx={{ fontWeight: 700, fontSize: "0.95rem" }}>{item.label}</Box>
              )}
              <Box className="details" sx={{ mt: "auto", pt: 1.25, display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.85rem", fontWeight: 700, color: "text.primary", transition: "color 0.15s ease" }}>
                View Details <ArrowForwardIcon sx={{ fontSize: 15 }} />
              </Box>
            </Box>
          </Box>
          )}
        </Box>

        {/* Applications and guides */}
        <Box sx={{ px: 3, py: 3.5, borderLeft: `1px solid ${LINE}` }}>
          {!!column.applications?.length && (
            <>
              <Typography sx={{ ...headingSx, borderBottom: "none", pb: 0, mb: 1 }}>By Application</Typography>
              <Box sx={{ display: "flex", flexDirection: "column", mb: 3 }}>
                {column.applications.map((l) => (
                  <Box key={l.href} component={Link} href={l.href} onClick={onNavigate} sx={sideLinkSx}>
                    {l.label}
                  </Box>
                ))}
              </Box>
            </>
          )}
          {!!resources.length && (
            <>
              <Typography sx={{ ...headingSx, borderBottom: "none", pb: 0, mb: 1 }}>Guides & Downloads</Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {resources.map((l) => {
                  const pdf = /pdf/i.test(l.label);
                  const Icon = pdf ? PictureAsPdfOutlinedIcon : MenuBookOutlinedIcon;
                  return (
                    <Box
                      key={l.href}
                      component={l.external ? "a" : Link}
                      href={l.href}
                      onClick={onNavigate}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      sx={{ display: "flex", alignItems: "center", gap: 1.25, p: 1.25, borderRadius: "6px", bgcolor: "#F5F8FB", color: "text.primary", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600, lineHeight: 1.3, transition: "background-color 0.15s ease, color 0.15s ease", "&:hover": { bgcolor: "rgba(0,114,188,0.08)", color: BLUE } }}
                    >
                      <Icon sx={{ fontSize: 20, color: BLUE, flexShrink: 0 }} />
                      {l.label}
                    </Box>
                  );
                })}
              </Box>
            </>
          )}
        </Box>
      </Box>

      {viewAll && (
        <Box
          component={Link}
          href={viewAll.href}
          onClick={onNavigate}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0.75,
            py: 1.4,
            borderTop: `1px solid ${LINE}`,
            bgcolor: "#F7FAFC",
            color: BLUE,
            fontWeight: 700,
            fontSize: "0.92rem",
            textDecoration: "none",
            transition: "background-color 0.15s ease",
            "&:hover": { bgcolor: "rgba(0,114,188,0.08)" },
            "&:hover svg": { transform: "translateX(3px)" },
          }}
        >
          {viewAll.label} <ArrowForwardIcon sx={{ fontSize: 17, transition: "transform 0.15s ease" }} />
        </Box>
      )}
    </Box>
  );
}

const sideLinkSx = {
  py: 0.7,
  fontSize: "0.93rem",
  color: "text.primary",
  textDecoration: "none",
  transition: "color 0.15s ease, transform 0.15s ease",
  "&:hover": { color: BLUE, transform: "translateX(3px)" },
} as const;

/** A row that becomes the active one on hover/focus (blue, with an arrow). With
 *  an href it is also a link (types); without, just a selector (By Pressure...). */
function HoverRow({ href, label, on, onHover, onNavigate }: { href?: string; label: string; on: boolean; onHover: () => void; onNavigate?: () => void }) {
  return (
    <Box
      {...(href ? { component: Link, href, onClick: onNavigate } : { component: "button", type: "button", onClick: onHover })}
      onMouseEnter={onHover}
      onFocus={onHover}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        py: 1.1,
        px: 1.5,
        border: 0,
        borderRadius: "3px",
        fontFamily: "inherit",
        fontSize: "0.98rem",
        fontWeight: on ? 700 : 500,
        color: on ? BLUE : "text.primary",
        bgcolor: on ? "rgba(0,114,188,0.08)" : "transparent",
        boxShadow: on ? `inset 3px 0 0 ${BLUE}` : "none",
        textAlign: "left",
        textDecoration: "none",
        cursor: "pointer",
        transition: "background-color 0.15s ease, color 0.15s ease",
      }}
    >
      {label}
      <ChevronRightIcon sx={{ fontSize: 20, opacity: on ? 1 : 0.25, transition: "opacity 0.15s ease" }} />
    </Box>
  );
}

/**
 * Desktop mega menu. With several columns (Products) it shows a full-width
 * tab bar of categories; hovering a tab swaps the panel below to that
 * category's types, related applications, and guides/catalogue links. With a
 * single column (Applications) it shows the panel on its own.
 */
export default function MegaMenuPanel({
  columns,
  onNavigate,
}: {
  columns: MegaMenuColumn[];
  // Called when a link in the panel is clicked, so the menu closes and the
  // new page is visible straight away.
  onNavigate?: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = columns[activeIndex] ?? columns[0];
  const tabbed = columns.length > 1;
  const grouped = active.items.some((it) => it.subItems?.length);
  const linked = !!active.pressureByType;
  const withPressure = !!active.pressures?.length;

  return (
    <Box
      sx={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        zIndex: 20,
        animation: `${fadeDown} 0.2s ease-out`,
      }}
    >
      {tabbed && (
        <Box sx={{ bgcolor: "#fff", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
          <Box
            sx={{
              maxWidth: "1280px",
              mx: "auto",
              px: { md: 4 },
              display: "grid",
              gridTemplateColumns: `repeat(${columns.length}, 1fr)`,
            }}
          >
            {columns.map((col, i) => {
              const isActive = i === activeIndex;
              return (
                <Box
                  key={col.heading}
                  component={Link}
                  href={col.href}
                  onClick={onNavigate}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.5,
                    py: 1.25,
                    px: 1,
                    textAlign: "center",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: isActive ? "primary.main" : "primary.dark",
                    background: isActive
                      ? "linear-gradient(180deg, rgba(0,114,188,0.07) 0%, rgba(0,114,188,0.2) 100%)"
                      : "transparent",
                    borderLeft: i === 0 ? "none" : `1px solid ${LINE}`,
                    boxShadow: isActive ? "inset 0 -3px 0 #0072BC" : "none",
                    transition: "background 0.2s ease, color 0.15s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      background: "linear-gradient(180deg, rgba(0,114,188,0.07) 0%, rgba(0,114,188,0.2) 100%)",
                    },
                    "&:active": { background: "rgba(0,114,188,0.26)" },
                  }}
                >
                  {col.heading}
                  <KeyboardArrowDownIcon
                    sx={{
                      fontSize: 16,
                      transition: "transform 0.2s ease",
                      transform: isActive ? "rotate(180deg)" : "none",
                    }}
                  />
                </Box>
              );
            })}
          </Box>
        </Box>
      )}

      {/* One white panel that stays put while tabs change; only what is inside
          it is swapped (and fades), so the page behind never shows through. */}
      <Box sx={{ maxWidth: "1280px", mx: "auto", px: { md: 4 } }}>
        <Box sx={{ bgcolor: "#fff", boxShadow: "0 24px 48px rgba(0,0,0,0.14)", borderTop: tabbed ? "none" : `1px solid ${LINE}` }}>
      {linked ? (
          <ShopByPanel key={active.heading} column={active} onNavigate={onNavigate} />
      ) : (
        <Box
          key={active.heading}
          sx={{
            px: 5,
            py: 4,
            display: "grid",
            gridTemplateColumns: withPressure ? "1.3fr 0.8fr 1fr 1.1fr" : "repeat(3, 1fr)",
            columnGap: withPressure ? 5 : 6,
            animation: `${contentFade} 0.15s ease-out`,
          }}
        >
          {grouped ? (
            <TypeGroupsColumn items={active.items} onNavigate={onNavigate} />
          ) : (
            <LinkColumn heading={tabbed ? "By Type" : active.heading} links={active.items} onNavigate={onNavigate} />
          )}
          {withPressure && <LinkColumn heading="By Pressure" links={active.pressures!} onNavigate={onNavigate} />}
          {!!active.applications?.length && (
            <LinkColumn heading="By Application" links={active.applications} onNavigate={onNavigate} />
          )}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {(active.resources ?? []).map((group) => (
              <LinkColumn key={group.heading} heading={group.heading} links={group.links} onNavigate={onNavigate} />
            ))}
          </Box>
        </Box>
      )}
        </Box>
      </Box>
    </Box>
  );
}
