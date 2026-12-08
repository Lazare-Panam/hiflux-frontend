"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Collapse } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import { useQuery } from "@tanstack/react-query";
import type { MegaMenuColumn, NavSubItem } from "./navData";
import { BLUE } from "@/theme/brand";

const LINE = "rgba(0,0,0,0.08)";

type MenuGroup = { name: string; href: string; summary: string; links: NavSubItem[] };
type MenuEntry = { image: string | null; maxPsi: number | null; groups: MenuGroup[] };

const groupTitle = (g: MenuGroup) => (g.links.length ? `By ${g.name.replace(/ Rating$/, "")}` : g.name);
const iconFor = (name: string) => (/pressure/i.test(name) ? SpeedOutlinedIcon : /size|length/i.test(name) ? StraightenOutlinedIcon : CategoryOutlinedIcon);

/**
 * Products in the mobile drawer: one collapsible row per category (one open at
 * a time). Inside, the category's types; for valves (pressureByType) each type
 * opens to the same three "By ..." choices as the desktop menu, read from
 * /api/menu-pressures.
 */
export default function MobileProductsMenu({
  columns,
  open,
  onNavigate,
}: {
  columns: MegaMenuColumn[];
  /** Whether the Products section is expanded; data is only fetched then. */
  open: boolean;
  onNavigate: () => void;
}) {
  const [openCat, setOpenCat] = useState<string | null>(null);
  const [openType, setOpenType] = useState<string | null>(null);
  const { data } = useQuery<Record<string, MenuEntry>>({
    queryKey: ["menu-shop-by"],
    queryFn: () => fetch("/api/menu-pressures").then((r): Promise<Record<string, MenuEntry>> => r.json()),
    staleTime: 60 * 60 * 1000,
    enabled: open,
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column", borderTop: `1px solid ${LINE}` }}>
      {columns.map((col) => {
        const catOpen = openCat === col.heading;
        return (
          <Box key={col.heading} sx={{ borderBottom: `1px solid ${LINE}` }}>
            <Box
              component="button"
              type="button"
              aria-expanded={catOpen}
              onClick={() => {
                setOpenCat(catOpen ? null : col.heading);
                setOpenType(null);
              }}
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                py: 1.5,
                px: 1,
                border: 0,
                bgcolor: "transparent",
                fontFamily: "inherit",
                fontSize: "0.95rem",
                fontWeight: catOpen ? 700 : 600,
                color: catOpen ? BLUE : "text.primary",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              {col.heading}
              <ExpandMoreIcon sx={{ fontSize: 20, color: catOpen ? BLUE : "text.secondary", transition: "transform 0.2s ease", transform: catOpen ? "rotate(180deg)" : "none" }} />
            </Box>

            <Collapse in={catOpen} unmountOnExit>
              <Box sx={{ pb: 1.5, px: 1 }}>
                {col.items.map((it) => {
                  const entry = col.pressureByType ? data?.[it.href] : undefined;
                  const expandable = !!col.pressureByType;
                  const typeOpen = openType === it.href;
                  return (
                    <Box key={it.href + it.label} sx={{ borderRadius: "8px", bgcolor: typeOpen ? "#F5F8FB" : "transparent", mb: 0.5 }}>
                      {expandable ? (
                        <Box
                          component="button"
                          type="button"
                          aria-expanded={typeOpen}
                          onClick={() => setOpenType(typeOpen ? null : it.href)}
                          sx={rowSx(typeOpen)}
                        >
                          {it.label}
                          <ExpandMoreIcon sx={{ fontSize: 18, color: "text.secondary", transition: "transform 0.2s ease", transform: typeOpen ? "rotate(180deg)" : "none" }} />
                        </Box>
                      ) : (
                        <Box component={Link} href={it.href} onClick={onNavigate} sx={rowSx(false)}>
                          {it.label}
                          <ChevronRightIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                        </Box>
                      )}

                      {expandable && (
                        <Collapse in={typeOpen} unmountOnExit>
                          <Box sx={{ px: 1.25, pb: 1.5 }}>
                            {entry?.image && (
                              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.25 }}>
                                <Box sx={{ width: 56, height: 56, flexShrink: 0, borderRadius: "6px", bgcolor: "#fff", border: "1px solid #E3ECF5", display: "grid", placeItems: "center" }}>
                                  <Image src={entry.image} alt={it.label} width={48} height={48} style={{ objectFit: "contain", width: 44, height: 44, mixBlendMode: "multiply" }} />
                                </Box>
                                {entry.maxPsi && (
                                  <Box sx={{ fontSize: "0.8rem", color: "text.secondary", textTransform: "none" }}>
                                    Up to <b>{entry.maxPsi.toLocaleString("en-GB")} psi</b>
                                  </Box>
                                )}
                              </Box>
                            )}
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
                              {(entry?.groups ?? []).map((g) => {
                                const Icon = iconFor(g.name);
                                return (
                                  <Box
                                    key={g.name}
                                    component={Link}
                                    href={g.href}
                                    onClick={onNavigate}
                                    sx={{ display: "flex", alignItems: "center", gap: 1.25, px: 1.25, py: 1, borderRadius: "6px", bgcolor: "#fff", border: "1px solid #E3ECF5", color: "text.primary", textDecoration: "none", "&:active": { borderColor: BLUE } }}
                                  >
                                    <Icon sx={{ fontSize: 20, color: BLUE, flexShrink: 0 }} />
                                    <Box sx={{ minWidth: 0, flex: 1 }}>
                                      <Box sx={{ fontWeight: 700, fontSize: "0.88rem", lineHeight: 1.3 }}>{groupTitle(g)}</Box>
                                      <Box sx={{ fontSize: "0.75rem", color: "text.secondary", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.summary}</Box>
                                    </Box>
                                    <ArrowForwardIcon sx={{ fontSize: 17, color: "text.secondary", flexShrink: 0 }} />
                                  </Box>
                                );
                              })}
                              {!data && <Box sx={{ height: 44, borderRadius: "6px", bgcolor: "rgba(0,0,0,0.04)" }} />}
                            </Box>
                            {!it.href.includes("#") && (
                              <Box
                                component={Link}
                                href={it.href}
                                onClick={onNavigate}
                                sx={{ mt: 1.25, display: "flex", alignItems: "center", justifyContent: "center", gap: 0.75, py: 1.1, borderRadius: "3px", bgcolor: BLUE, color: "#fff", fontWeight: 700, fontSize: "0.88rem", textDecoration: "none" }}
                              >
                                {entry && !entry.groups.length ? "View" : "Configure"} {it.label}
                                <ArrowForwardIcon sx={{ fontSize: 17 }} />
                              </Box>
                            )}
                          </Box>
                        </Collapse>
                      )}
                    </Box>
                  );
                })}

                <Box
                  component={Link}
                  href={col.href}
                  onClick={onNavigate}
                  sx={{ mt: 0.75, display: "inline-flex", alignItems: "center", gap: 0.5, px: 1.25, py: 0.75, fontSize: "0.85rem", fontWeight: 700, color: BLUE, textDecoration: "none" }}
                >
                  View All {col.heading} <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Box>
              </Box>
            </Collapse>
          </Box>
        );
      })}
    </Box>
  );
}

const rowSx = (on: boolean) =>
  ({
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 1,
    px: 1.25,
    py: 1.1,
    border: 0,
    borderRadius: "8px",
    bgcolor: "transparent",
    fontFamily: "inherit",
    fontSize: "0.9rem",
    fontWeight: on ? 700 : 500,
    color: on ? BLUE : "text.primary",
    textAlign: "left",
    textDecoration: "none",
    cursor: "pointer",
  }) as const;
