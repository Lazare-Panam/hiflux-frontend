"use client";

/**
 * "A closer look inside" on the Products page: HIFLUX catalogue cutaway
 * drawings with each part labelled (data in products/data/cutaways.ts).
 * Not to be confused with Landing/FactoryMosaic.tsx (homepage factory photos).
 *
 * This file keeps the state (which drawing, which part is highlighted) and
 * lays out the pieces from ./cutaway. Illustrations only (not dimensional
 * drawings), so there is no drawing frame or title block.
 */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { CONTENT_MAX, RADIUS, SectionTitle, StudioBackdrop, type Palette } from "@/app/Common/ui";
import { columnLayout, type Cutaway } from "./cutawayLayout";
import PartList from "./PartList";
import ColumnLabels from "./ColumnLabels";
import PartMarkers from "./PartMarkers";
import RealPartCard from "./RealPartCard";
import PhonePager from "./PhonePager";
import PartsCaption from "./PartsCaption";

export type { Cutaway };

// One studio colour per part, cycling like the category tiles above.
const TONES: Palette[] = ["blue", "warm", "lavender", "warmBlue"];

export default function CutawayViewer({ items }: { items: Cutaway[] }) {
  const [i, setI] = useState(0); // which drawing
  const [hot, setHot] = useState<number | null>(null); // which part is highlighted
  const cur = items[i];

  // Height of the drawing box, so column labels can be spaced in pixels.
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxH, setBoxH] = useState(0);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxH(el.clientHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [i]);
  const rows = cur.cols && boxH ? columnLayout(cur, boxH) : null;

  // Phones: the list is one swipeable row, so keep the chosen part in view.
  const listRef = useRef<HTMLDivElement>(null);
  const pick = (n: number) => {
    const k = (n + items.length) % items.length;
    setI(k);
    setHot(null);
    const list = listRef.current;
    const tab = list?.children[k] as HTMLElement | undefined;
    if (list && tab && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  return (
    <Box component="section" sx={{ bgcolor: "#F3F5F8", py: { xs: 6, md: 9 } }}>
      <SectionTitle sub="See the main components inside HIFLUX valves and fittings.">A closer look inside</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "340px 1fr" }, gap: { xs: 2, md: 3 }, alignItems: "stretch" }}>
        <PartList items={items} current={i} listRef={listRef} onPick={pick} onHover={(n) => { setI(n); setHot(null); }} />

        <Typography sx={{ display: { xs: "block", md: "none" }, mt: -1, textAlign: "center", color: "text.secondary", fontSize: "0.78rem" }}>
          Swipe for more parts · Tap a number on the drawing to name it
        </Typography>

        {/* Drawing sheet */}
        <Box role="tabpanel" sx={{ bgcolor: "#fff", borderRadius: RADIUS, boxShadow: "0 18px 40px rgba(15,40,70,0.10)", p: { xs: 1.5, md: 2 } }}>
          <Box
            sx={{
              position: "relative",
              height: { xs: 360, md: 580 },
              borderRadius: RADIUS,
              bgcolor: "#F7F4F1",
              overflow: "hidden",
            }}
          >
            {/* studio backdrop in the part's colour */}
            <StudioBackdrop key={`bg-${i}`} palette={TONES[i % TONES.length]} horizon={66} />
            {/* Drawing box sized to the image's own ratio, so the labels sit on the parts.
                The left inset leaves room for the "The Real Part" card, so it never covers the drawing. */}
            <Box sx={{ position: "absolute", top: 24, right: 24, bottom: 56, left: cur.photo ? { xs: 24, sm: 136, md: 230 } : 24, containerType: "size", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box ref={boxRef} key={cur.img} sx={{ position: "relative", width: `min(100cqw, ${cur.ratio} * 100cqh)`, aspectRatio: String(cur.ratio), animation: "dwgIn 0.35s ease", "@keyframes dwgIn": { from: { opacity: 0, transform: "scale(0.97)" }, to: { opacity: 1, transform: "none" } } }}>
                <Image src={cur.img} alt={`Cutaway illustration of a HIFLUX ${cur.title.toLowerCase()}, main components labelled`} fill quality={90} sizes="(max-width: 900px) 90vw, 55vw" style={{ objectFit: "contain" }} />
                {cur.cols && rows && <ColumnLabels cur={cur} cols={cur.cols} rows={rows} boxH={boxH} hot={hot} setHot={setHot} />}
                <PartMarkers cur={cur} hot={hot} setHot={setHot} />
              </Box>
            </Box>
            {cur.photo && <RealPartCard key={`ph-${i}`} cur={cur} photo={cur.photo} />}
            <PhonePager current={i} total={items.length} onPick={pick} />
            <Typography sx={{ position: "absolute", right: 12, bottom: 8, fontSize: "0.72rem", color: "text.secondary" }}>
              Illustration only, not to scale
            </Typography>
          </Box>

          <PartsCaption cur={cur} hot={hot} setHot={setHot} />
        </Box>
      </Box>
    </Box>
  );
}
