"use client";

/**
 * The line of years under the cards: one dot per year, filled in blue up to
 * the card in view. Clicking a year scrolls to its card.
 */
import { Box } from "@mui/material";
import { BLUE } from "@/app/Common/ui";
import { TIMELINE } from "../data";

type Props = {
  /** Index of the card in view. */
  active: number;
  goTo: (i: number) => void;
};

export default function TimelineRail({ active, goTo }: Props) {
  const last = TIMELINE.length - 1;
  return (
    <Box
      sx={{
        position: "relative",
        height: { xs: 30, md: 44 },
        mt: { xs: 3, md: 4 },
        mx: 1,
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 7,
          height: 3,
          borderRadius: 2,
          bgcolor: "rgba(0,114,188,0.12)",
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          left: 0,
          top: 7,
          height: 3,
          borderRadius: 2,
          width: `${(active / last) * 100}%`,
          bgcolor: BLUE,
          transition: "width 0.4s ease",
        }}
      />
      {TIMELINE.map((t, i) => {
        const reached = i <= active;
        return (
          <Box
            key={t.year}
            component="button"
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to ${t.year}`}
            aria-current={i === active ? "step" : undefined}
            sx={{
              position: "absolute",
              top: 0,
              left: `${(i / last) * 100}%`,
              transform: "translateX(-50%)",
              p: 0,
              border: 0,
              bgcolor: "transparent",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0.75,
            }}
          >
            <Box
              sx={{
                width: 17,
                height: 17,
                borderRadius: "50%",
                bgcolor: reached ? BLUE : "#fff",
                border: `2px solid ${reached ? BLUE : "rgba(0,114,188,0.3)"}`,
                boxShadow: i === active ? "0 0 0 5px rgba(0,114,188,0.15)" : "none",
                transition: "all 0.25s ease",
              }}
            />
            <Box
              component="span"
              sx={{
                display: {
                  xs: i === active ? "block" : "none",
                  md: "block",
                },
                fontSize: "0.78rem",
                fontWeight: 700,
                color: i === active ? BLUE : reached ? "text.primary" : "text.secondary",
              }}
            >
              {t.year}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
