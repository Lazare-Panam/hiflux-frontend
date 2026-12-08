"use client";

/**
 * Desktop mega menu (the big dropdown under "Products" / "Applications").
 *
 * - With several columns (Products) it shows a row of category tabs; hovering
 *   a tab swaps the panel below to that category.
 * - With a single column (Applications) it shows the panel on its own.
 *
 * Which panel is shown inside:
 * - categories with `pressureByType` in navData.ts → ShopByPanel (big layout)
 * - everything else → SimplePanel (columns of links)
 */
import { useState } from "react";
import { Box } from "@mui/material";
import type { MegaMenuColumn } from "../navData";
import { LINE, fadeDown } from "./styles";
import CategoryTabs from "./CategoryTabs";
import ShopByPanel from "./ShopByPanel";
import SimplePanel from "./SimplePanel";

type Props = {
  columns: MegaMenuColumn[];
  // Called when a link in the panel is clicked, so the menu closes and the
  // new page is visible straight away.
  onNavigate?: () => void;
};

export default function MegaMenuPanel({ columns, onNavigate }: Props) {
  // Which category tab is hovered (starts with the first one).
  const [activeIndex, setActiveIndex] = useState(0);
  const active = columns[activeIndex] ?? columns[0];
  const tabbed = columns.length > 1;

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
      {tabbed && <CategoryTabs columns={columns} activeIndex={activeIndex} onSelect={setActiveIndex} onNavigate={onNavigate} />}

      {/* One white panel that stays put while tabs change; only what is inside
          it is swapped (and fades), so the page behind never shows through.
          key={active.heading} restarts the inside for each tab. */}
      <Box sx={{ maxWidth: "1280px", mx: "auto", px: { md: 4 } }}>
        <Box sx={{ bgcolor: "#fff", boxShadow: "0 24px 48px rgba(0,0,0,0.14)", borderTop: tabbed ? "none" : `1px solid ${LINE}` }}>
          {active.pressureByType ? (
            <ShopByPanel key={active.heading} column={active} onNavigate={onNavigate} />
          ) : (
            <SimplePanel key={active.heading} column={active} tabbed={tabbed} onNavigate={onNavigate} />
          )}
        </Box>
      </Box>
    </Box>
  );
}
