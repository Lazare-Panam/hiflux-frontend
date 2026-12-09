"use client";

import { useRef, useState, type ReactNode } from "react";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import PanelTabs from "./PanelTabs";
import { HEADER_HEIGHT } from "@/app/Common/Navbar/constants";

export type PanelTab = { id: string; label: string; icon?: SvgIconComponent; content: ReactNode };

/**
 * The right-hand panel next to the configurator: a row of tabs (Dimensions,
 * Part Numbers…) and the picked one below.
 * It sits on the product panel's white surface (no frame of its own), grows
 * with its content and scrolls with the page; the tab row stays pinned under
 * the header while you read. Every tab
 * stays in the page (only hidden), so search engines still read them all.
 */
export default function DetailPanel({ tabs }: { tabs: PanelTab[] }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const panelRef = useRef<HTMLDivElement>(null);
  // A new tab starts at its top: bring the panel back up if the visitor had scrolled past it.
  const pick = (id: string) => {
    setActive(id);
    const el = panelRef.current;
    if (el && el.getBoundingClientRect().top < HEADER_HEIGHT) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box
      ref={panelRef}
      sx={{ scrollMarginTop: HEADER_HEIGHT, minWidth: 0 }}
    >
      {/* The tab row stays pinned under the header while you read */}
      <Box sx={{ position: "sticky", top: HEADER_HEIGHT, zIndex: 5 }}>
        <PanelTabs label="Product details" items={tabs.map((t) => ({ value: t.id, label: t.label, icon: t.icon }))} value={active} onChange={pick} />
      </Box>
      <Box sx={{ pt: 3 }}>
        {tabs.map((t) => (
          <Box key={t.id} id={t.id} role="tabpanel" aria-label={t.label} hidden={t.id !== active}>
            {t.content}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
