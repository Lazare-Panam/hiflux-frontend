"use client";

import { useRef, useState } from "react";
import { Box } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { BLUE, LINE } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import { TIMELINE } from "../data";
import TimelineCard from "./TimelineCard";
import TimelineRail from "./TimelineRail";

/**
 * "Our History": HIFLUX's milestones as a row of cards you can scroll or
 * step through with the arrows, plus a line of years underneath.
 * Data: TIMELINE in ../data.ts (add a year there and it appears here).
 *
 * It is interactive: it remembers which card is showing (useState), holds a
 * reference to the scrolling row (useRef) and reacts to clicks and scrolling.
 * That is what "use client" at the top allows.
 */

export function Timeline() {
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const last = TIMELINE.length - 1;

  const itemLeft = (i: number) => (track.current?.children[i] as HTMLElement | undefined)?.offsetLeft ?? 0;
  const goTo = (i: number) =>
    track.current?.scrollTo({
      left: itemLeft(Math.max(0, Math.min(last, i))) - itemLeft(0),
      behavior: "smooth",
    });
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    // At the far end the last cards can't reach the left edge: count them as reached.
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setActive(last);
    const x = el.scrollLeft + itemLeft(0);
    let i = 0;
    while (i < last && itemLeft(i + 1) <= x + 20) i++;
    setActive(i);
  };

  const arrowSx = {
    width: 44,
    height: 44,
    borderRadius: "50%",
    border: `1px solid ${LINE}`,
    bgcolor: "#fff",
    color: BLUE,
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
    "&:hover": { bgcolor: BLUE, color: "#fff", borderColor: BLUE },
    "&:disabled": {
      opacity: 0.35,
      cursor: "default",
      bgcolor: "#fff",
      color: BLUE,
      borderColor: LINE,
    },
  } as const;

  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Our History"
          title="16 Years Of High Pressure"
          sub="From a Daejeon start-up to a certified hydrogen company with a UK arm: milestones from HIFLUX's history."
          aside={
            <Box sx={{ display: "flex", gap: 1 }}>
              <Box component="button" type="button" aria-label="Earlier" disabled={active === 0} onClick={() => goTo(active - 1)} sx={arrowSx}>
                <ChevronLeftIcon />
              </Box>
              <Box component="button" type="button" aria-label="Later" disabled={active === last} onClick={() => goTo(active + 1)} sx={arrowSx}>
                <ChevronRightIcon />
              </Box>
            </Box>
          }
        />

        <Box
          ref={track}
          component="ol"
          onScroll={onScroll}
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            pb: 1.5,
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: {
              xs: "85%",
              sm: "calc((100% - 24px) / 2)",
              md: "calc((100% - 48px) / 3)",
              xl: "calc((100% - 72px) / 4)",
            },
            columnGap: 3,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {TIMELINE.map((t, i) => (
            <Box component="li" key={t.year} sx={{ scrollSnapAlign: "start", display: "flex" }}>
              <TimelineCard t={t} i={i} />
            </Box>
          ))}
        </Box>

        {/* Progress rail: one stop per year, filled up to the card in view */}
        <TimelineRail active={active} goTo={goTo} />
      </Wide>
    </Box>
  );
}
