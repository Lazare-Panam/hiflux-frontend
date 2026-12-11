"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import PanelTabs from "./PanelTabs";
import { HEADER_HEIGHT } from "@/app/Common/Navbar/constants";
import { LINE } from "../configurator/styles";

export type PanelTab = { id: string; label: string; icon?: SvgIconComponent; content: ReactNode };

/** Height of the pinned section bar on phones, so a section's heading lands below it. */
const PHONE_BAR = 56;
/** Phones and small tablets (below MUI's md breakpoint) read the sections one after another. */
const PHONE = "(max-width: 899.95px)";

/**
 * The right-hand panel next to the configurator (Dimensions, Inside The Valve,
 * Specification, Part Numbers).
 *
 * Desktop: a row of tabs pinned under the header, the picked one shown below.
 * Phones: every section is shown in turn, each under its own heading, so
 * scrolling finds them all; the bar pinned under the header jumps to a section
 * and lights up the one being read.
 * Every section stays in the page either way, so search engines read them all.
 */
/**
 * Scrolls a section's top to just under the pinned bar. Photos above it can
 * finish loading on the way and push it down, so the aim is checked again a
 * few times and corrected.
 */
function scrollToSection(el: HTMLElement) {
  const offset = () => el.getBoundingClientRect().top - HEADER_HEIGHT - PHONE_BAR;
  window.scrollTo({ top: window.scrollY + offset(), behavior: "smooth" });
  let checks = 0;
  // Stops as soon as the reader scrolls themselves.
  const stop = () => {
    window.clearInterval(check);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("wheel", stop);
  };
  const check = window.setInterval(() => {
    const off = offset();
    if (Math.abs(off) > 4) window.scrollTo({ top: window.scrollY + off, behavior: "smooth" });
    if (++checks >= 4) stop();
  }, 500);
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("wheel", stop, { passive: true });
}

export default function DetailPanel({ tabs }: { tabs: PanelTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id);
  // A new set of tabs (e.g. a special valve's type picked, bringing its own
  // Dimensions and Inside The Valve) opens on the first again.
  const ids = tabs.map((t) => t.id).join(",");
  const [shownIds, setShownIds] = useState(ids);
  if (ids !== shownIds) {
    setShownIds(ids);
    setActive(tabs[0]?.id);
  }
  const panelRef = useRef<HTMLDivElement>(null);

  // Phones: the section whose top has passed the pinned bar is the one being read.
  useEffect(() => {
    const phone = window.matchMedia(PHONE);
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!phone.matches) return;
        const line = HEADER_HEIGHT + PHONE_BAR + 24;
        let current = tabs[0]?.id;
        for (const t of tabs) {
          const el = document.getElementById(t.id);
          if (el && el.getBoundingClientRect().top <= line) current = t.id;
        }
        setActive(current);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [tabs]);

  const pick = (id: string) => {
    if (window.matchMedia(PHONE).matches) {
      // Phones: every section is on the page; go to it.
      const el = document.getElementById(id);
      if (el) scrollToSection(el);
      setActive(id);
      return;
    }
    // Desktop: show that tab, starting at its top if the visitor had scrolled past the panel.
    setActive(id);
    const el = panelRef.current;
    if (el && el.getBoundingClientRect().top < HEADER_HEIGHT) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box ref={panelRef} sx={{ scrollMarginTop: HEADER_HEIGHT, minWidth: 0 }}>
      <Box sx={{ position: "sticky", top: HEADER_HEIGHT, zIndex: 5 }}>
        <PanelTabs label="Product details" items={tabs.map((t) => ({ value: t.id, label: t.label, icon: t.icon }))} value={active} onChange={pick} />
      </Box>
      <Box sx={{ pt: 3 }}>
        {tabs.map((t, i) => (
          <Box
            key={t.id}
            id={t.id}
            role="tabpanel"
            aria-label={t.label}
            sx={{
              scrollMarginTop: HEADER_HEIGHT + PHONE_BAR,
              // Phones: all sections, divided by a line. Desktop: only the open tab.
              display: { xs: "block", md: t.id === active ? "block" : "none" },
              ...(i > 0 && { mt: { xs: 5, md: 0 }, pt: { xs: 4, md: 0 }, borderTop: { xs: `1px solid ${LINE}`, md: "none" } }),
            }}
          >
            {t.content}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
