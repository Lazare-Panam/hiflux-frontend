"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { BLUE, BLUE_DARK, LINE, RADIUS, StudioBackdrop } from "@/app/Common/ui";
import { TONES, type Cutaway } from "./cutawayLayout";

/**
 * The list of parts to look inside. Desktop: a column on the left (hovering
 * a part shows it). Phones: one swipeable row above the drawing.
 */
export default function PartList({
  items,
  current,
  listRef,
  onPick,
  onHover,
}: {
  items: Cutaway[];
  current: number;
  listRef: React.RefObject<HTMLDivElement | null>;
  onPick: (n: number) => void;
  onHover: (n: number) => void;
}) {
  return (
    <Box
      ref={listRef}
      role="tablist"
      aria-label="Parts to look inside"
      sx={{
        display: "grid",
        gridAutoFlow: { xs: "column", md: "row" },
        gridAutoColumns: { xs: "minmax(168px, 46%)", sm: "minmax(200px, 30%)", md: "auto" },
        gridTemplateColumns: { md: "1fr" },
        gap: { xs: 1, md: 0.75 },
        alignContent: "start",
        overflowX: { xs: "auto", md: "visible" },
        scrollSnapType: { xs: "x mandatory", md: "none" },
        scrollPaddingInline: 16,
        mx: { xs: -2, md: 0 },
        px: { xs: 2, md: 0 },
        py: { xs: 0.5, md: 0 },
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }}
    >
      {items.map((c, n) => {
        const on = n === current;
        return (
          <Box
            key={c.title}
            component="button"
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onPick(n)}
            // Real mouse on a device that can hover (not a tap on a phone).
            onMouseEnter={(e) => { if (e.nativeEvent instanceof MouseEvent && window.matchMedia("(hover: hover)").matches) onHover(n); }}
            sx={{
              scrollSnapAlign: "start",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1,
              pr: 1.5,
              textAlign: "left",
              fontFamily: "inherit",
              cursor: "pointer",
              bgcolor: "#fff",
              border: `1px solid ${on ? BLUE : LINE}`,
              borderLeft: `4px solid ${on ? BLUE : "transparent"}`,
              borderRadius: RADIUS,
              boxShadow: on ? "0 10px 24px rgba(0,83,155,0.12)" : "none",
              transition: "all 0.2s ease",
              "&:hover": { borderColor: BLUE },
            }}
          >
            <Box sx={{ position: "relative", width: { xs: 48, md: 44 }, height: { xs: 48, md: 44 }, flexShrink: 0, borderRadius: RADIUS, overflow: "hidden" }}>
              {/* Same studio colour as the part's big backdrop */}
              <StudioBackdrop palette={TONES[n % TONES.length]} horizon={62} />
              <Image src={c.photo ?? c.img} alt="" fill sizes="48px" style={{ objectFit: "contain", padding: 4, mixBlendMode: "multiply" }} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", color: on ? BLUE : "text.secondary" }}>
                {String(n + 1).padStart(2, "0")}
              </Typography>
              <Typography sx={{ fontWeight: 700, fontSize: { xs: "0.92rem", md: "1.02rem" }, lineHeight: 1.2, color: on ? BLUE_DARK : "text.primary" }}>{c.title}</Typography>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
