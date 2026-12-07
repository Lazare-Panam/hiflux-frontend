"use client";

import { Children, useRef, useState } from "react";
import { Box, type SxProps, type Theme } from "@mui/material";
import { BLUE } from "@/app/Landing/ui";

/**
 * A card grid that on phones becomes one swipeable row: each card takes most
 * of the screen width, the next one peeks in, and dots under the row show
 * where you are. From `sm` up the grid styles passed in `sx` apply as normal.
 * Use inside Wide (the row bleeds to the screen edges over its 16px gutter).
 */
export default function SwipeRail({
  children,
  sx,
  cardWidth = "84%",
  component = "div",
}: {
  children: React.ReactNode;
  /** The grid's own styles (display: grid, columns...), used from `sm` up. */
  sx: SxProps<Theme>;
  /** Width of a card on phones. */
  cardWidth?: string;
  component?: React.ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  const onScroll = () => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + 12;
    setActive(Math.min(count - 1, Math.round(el.scrollLeft / step)));
  };

  const goTo = (i: number) => {
    const el = ref.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <>
      <Box
        ref={ref}
        component={component}
        onScroll={onScroll}
        sx={[
          ...(Array.isArray(sx) ? sx : [sx]),
          {
            // Phones only: overrides the grid with a scroll-snapping row.
            "@media (max-width: 599.95px)": {
              display: "flex",
              gap: "12px",
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              scrollPaddingLeft: "16px",
              mx: -2,
              px: 2,
              pb: 0.5,
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
              "& > *": { flex: `0 0 ${cardWidth}`, minWidth: 0, scrollSnapAlign: "start" },
            },
          },
        ]}
      >
        {children}
      </Box>
      {count > 1 && (
        <Box sx={{ display: { xs: "flex", sm: "none" }, justifyContent: "center", alignItems: "center", gap: 0.75, mt: 2 }}>
          {Array.from({ length: count }, (_, i) => (
            <Box
              key={i}
              component="button"
              type="button"
              aria-label={`Show card ${i + 1} of ${count}`}
              onClick={() => goTo(i)}
              sx={{
                p: 0,
                border: 0,
                cursor: "pointer",
                height: 6,
                width: i === active ? 22 : 6,
                borderRadius: 3,
                bgcolor: i === active ? BLUE : "rgba(0,83,155,0.22)",
                transition: "width 0.25s ease, background-color 0.25s ease",
              }}
            />
          ))}
        </Box>
      )}
    </>
  );
}
