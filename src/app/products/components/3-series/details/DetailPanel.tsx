"use client";

import { useRef, useState, type ReactNode } from "react";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import PanelTabs from "./PanelTabs";
import { useMoreBelow } from "./useMoreBelow";
import { CARD_RADIUS, LINE, RAISED, TINT } from "../configurator/styles";
import { HEADER_HEIGHT } from "@/app/Common/Navbar/constants";

/** Space kept above (and below) the panel while it is pinned on desktop. */
const GAP = 20;

export type PanelTab = { id: string; label: string; icon?: SvgIconComponent; content: ReactNode };

/**
 * The right-hand panel next to the configurator: a row of tabs (Dimensions,
 * Part Numbers…) and the picked one below. On desktop it fills the screen height and stays in view
 * while the configurator scrolls, and long tabs scroll inside it. The footer
 * (the datasheet) stays pinned under every tab. Every tab
 * stays in the page (only hidden), so search engines still read them all.
 */
export default function DetailPanel({ tabs, footer }: { tabs: PanelTab[]; footer?: ReactNode }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const bodyRef = useRef<HTMLDivElement>(null);
  const pick = (id: string) => {
    setActive(id);
    bodyRef.current?.scrollTo({ top: 0 });
  };
  const more = useMoreBelow(bodyRef, active);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        position: { md: "sticky" },
        top: { md: HEADER_HEIGHT + GAP },
        height: { md: `calc(100vh - ${HEADER_HEIGHT + 2 * GAP}px)` },
        // A card on desktop. Phones: no card frame (it squeezed the content), so the sections sit on the page and the tabs can stay pinned
        overflow: { xs: "visible", md: "hidden" },
        border: { xs: 0, md: `1px solid ${LINE}` },
        borderRadius: { xs: 0, md: CARD_RADIUS },
        boxShadow: { xs: "none", md: RAISED },
        bgcolor: { xs: "transparent", md: "#fff" },
      }}
    >
      {/* The tab row keeps its height; on phones it stays pinned under the header while you scroll */}
      <Box sx={{ flexShrink: 0, position: { xs: "sticky", md: "static" }, top: { xs: HEADER_HEIGHT }, zIndex: 5 }}>
        <PanelTabs label="Product details" items={tabs.map((t) => ({ value: t.id, label: t.label, icon: t.icon }))} value={active} onChange={pick} />
      </Box>
      {/* On desktop the body scrolls inside the panel, with a thin blue scrollbar */}
      <Box sx={{ position: "relative", flex: 1, minHeight: 0, display: "flex" }}>
        <Box ref={bodyRef} sx={{ flex: 1, overflowY: { md: "auto" }, px: { xs: 0, md: 3 }, py: { xs: 3, md: 3 }, scrollbarWidth: "thin", scrollbarColor: `rgba(0,114,188,0.45) ${TINT}` }}>
          {tabs.map((t) => (
            <Box key={t.id} id={t.id} role="tabpanel" aria-label={t.label} hidden={t.id !== active}>
              {t.content}
            </Box>
          ))}
        </Box>
        {/* Soft fade at the foot while there is more to scroll (desktop only) */}
        <Box aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", left: 0, right: 12, bottom: 0, height: 56, pointerEvents: "none", background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, #fff 90%)", opacity: more ? 1 : 0, transition: "opacity 0.2s ease" }} />
      </Box>
      {footer && <Box sx={{ flexShrink: 0, borderTop: { md: `1px solid ${LINE}` }, bgcolor: { md: TINT }, px: { xs: 0, md: 3 }, py: { xs: 0, md: 1.5 } }}>{footer}</Box>}
    </Box>
  );
}
