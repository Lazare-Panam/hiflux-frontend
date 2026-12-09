"use client";

import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import Wide from "@/app/products/components/shared/Wide";
import { BRAND } from "../configurator/styles";

/** The site header is sticky and 88px tall; the menu sits right under it. */
const HEADER = 88;
const NAV = 52;
/** How far below the top a section lands when jumped to (header + menu). */
export const SECTION_OFFSET = HEADER + NAV;

export type NavItem = { id: string; label: string };

/**
 * Sticky menu of the page's sections under the product area. Clicking jumps
 * to a section; the section in view is underlined.
 */
export default function SectionNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The last section whose top has passed the menu is the current one.
    const onScroll = () => {
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= SECTION_OFFSET + 8) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // On narrow screens the menu scrolls sideways: keep the current link in view.
  useEffect(() => {
    const row = rowRef.current;
    const link = row?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (row && link) row.scrollTo({ left: link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  if (items.length < 2) return null;
  return (
    <Box component="nav" aria-label="On this page" sx={{ position: "sticky", top: HEADER, zIndex: 10, bgcolor: BRAND, boxShadow: "0 6px 18px rgba(0,40,90,0.12)" }}>
      <Wide ref={rowRef} sx={{ position: "relative", display: "flex", gap: { xs: 0.5, md: 1 }, overflowX: "auto", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
        {items.map(({ id, label }) => {
          const on = id === active;
          return (
            <Box
              key={id}
              component="a"
              href={`#${id}`}
              aria-current={on ? "location" : undefined}
              onClick={(e: React.MouseEvent) => {
                // Glide to the section (its scroll margin keeps it below the menu) and keep the link shareable.
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                history.replaceState(null, "", `#${id}`);
              }}
              sx={{ flexShrink: 0, display: "flex", alignItems: "center", height: NAV, px: { xs: 1.25, md: 1.75 }, fontSize: "0.9rem", fontWeight: 700, textDecoration: "none", color: on ? "#fff" : "rgba(255,255,255,0.78)", bgcolor: on ? "rgba(255,255,255,0.12)" : "transparent", boxShadow: on ? "inset 0 -3px 0 #fff" : "none", transition: "color 0.15s ease, background-color 0.15s ease", "&:hover": { color: "#fff", bgcolor: "rgba(255,255,255,0.08)" } }}
            >
              {label}
            </Box>
          );
        })}
      </Wide>
    </Box>
  );
}
