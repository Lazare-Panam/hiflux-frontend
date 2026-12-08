"use client";

/**
 * Pressure finder + category mosaic on /products. Pick a working pressure on
 * the scale and the categories rated for it stay lit; the others fade back.
 * Hiflux's own idea (pressure is what the range is known for); the studio
 * backdrops carry the Schwer-inspired look.
 *
 * This file keeps the chosen pressure and lays out the pieces in ./explorer;
 * the numbers and rules are in ./explorer/pressure.ts (tested).
 */
import { useRef, useState } from "react";
import { Box } from "@mui/material";
import { CONTENT_MAX, GREY_BG } from "@/app/Common/ui";
import PageHero from "../shared/PageHero";
import HeroPanel from "./explorer/HeroPanel";
import { ratedFor, type ExplorerCategory } from "./explorer/pressure";
import { glideTo } from "./explorer/glideTo";
import PressureSlider from "./explorer/PressureSlider";
import PressureBar from "./explorer/PressureBar";
import CategoryTile from "./explorer/CategoryTile";
import FindPartTile from "./explorer/FindPartTile";

export type { ExplorerCategory };

export default function ProductsExplorer({ categories }: { categories: ExplorerCategory[] }) {
  const [psi, setPsiState] = useState<number | null>(null);
  const mosaic = useRef<HTMLDivElement>(null);

  // Picking a pressure on the slider also brings the matching categories into view
  // (the top of the mosaic, just under the sticky header).
  const setPsi = (v: number | null) => {
    setPsiState(v);
    if (v === null) return;
    glideTo(() => {
      const el = mosaic.current;
      const bar = document.querySelector(".MuiAppBar-root")?.getBoundingClientRect().height ?? 0;
      return el ? el.getBoundingClientRect().top + window.scrollY - bar : window.scrollY;
    });
  };
  const count = categories.filter((c) => ratedFor(c, psi)).length;

  return (
    <Box component="section">
      {/* Top: wide studio banner (one part per category) with the title, then the pressure panel overlapping it */}
      <Box sx={{ pb: { xs: 5, md: 7 } }}>
        <PageHero
          crumbs={[{ label: "Products" }]}
          eyebrow="Our range"
          title="HIFLUX High-Pressure Products"
          shelf={categories.map((c) => c.image)}
          text="Valves, fittings, tubing, unions and adapters, regulators, LOK fittings and valves, and pressure, temperature and flow instruments, rated up to 150,000 psi depending on the series. Genuine HIFLUX product, traceable to the manufacturer, with certification copies on request."
        />
        <HeroPanel title="Find by pressure" sub="Choose your working pressure to see which categories are rated for it.">
          <PressureSlider psi={psi} count={count} total={categories.length} onChoose={setPsi} />
        </HeroPanel>
      </Box>

      {/* Mosaic */}
      <Box ref={mosaic} sx={{ bgcolor: GREY_BG, px: { xs: 2, md: 4 }, py: { xs: 4, md: 6 } }}>
        {/* The bar's pills change the pressure without scrolling (you're already here). */}
        {psi !== null && <PressureBar psi={psi} count={count} onChoose={setPsiState} />}
        <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gridAutoFlow: "dense", gap: { xs: 2, md: 2.5 } }}>
          {categories.map((c, i) => (
            <CategoryTile key={c.id} c={c} index={i} lit={ratedFor(c, psi)} />
          ))}
          <FindPartTile />
        </Box>
      </Box>
    </Box>
  );
}
