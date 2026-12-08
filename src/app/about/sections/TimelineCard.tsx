"use client";

/** One milestone card: big year, "03 / 12", title and bullet points. */
import { Box, Typography } from "@mui/material";
import { BLUE } from "@/app/Common/ui";
import { TIMELINE } from "../data";
import { CARD } from "./styles";

/** Hiflux's three tones (blue, warm, lavender), only as small accents. */
export const TONES = [
  { ink: BLUE, from: "#0072BC", to: "#6FAEDC" },
  { ink: "#B8661F", from: "#C9772E", to: "#EBB27A" },
  { ink: "#5E52B0", from: "#6F63C2", to: "#ADA3E6" },
];

type Props = {
  t: (typeof TIMELINE)[number];
  /** Position in the timeline (0 = first). */
  i: number;
};

export default function TimelineCard({ t, i }: Props) {
  const tone = TONES[i % 3];
  return (
    <Box
      sx={{
        ...CARD,
        flex: 1,
        position: "relative",
        overflow: "hidden",
        p: { xs: 2.5, md: 3 },
        borderTop: `4px solid ${tone.from}`,
        boxShadow: "0 10px 28px rgba(0,40,90,0.06)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "2.6rem", md: "3rem" },
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            background: `linear-gradient(180deg, ${tone.from} 0%, ${tone.to} 100%)`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {t.year}
        </Typography>
        <Typography
          sx={{
            fontSize: "0.75rem",
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: "text.secondary",
          }}
        >
          {String(i + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")}
        </Typography>
      </Box>
      <Typography
        component="h3"
        sx={{
          mt: 1.5,
          fontWeight: 800,
          fontSize: "1.12rem",
          lineHeight: 1.3,
        }}
      >
        {t.title}
      </Typography>
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          mt: 1.25,
          p: 0,
          color: "text.secondary",
          fontSize: "0.92rem",
          lineHeight: 1.6,
          "& li": { position: "relative", pl: 2 },
          "& li + li": { mt: 0.6 },
          "& li::before": {
            content: '""',
            position: "absolute",
            left: 0,
            top: "0.65em",
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: tone.from,
            opacity: 0.7,
          },
        }}
      >
        {t.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </Box>
    </Box>
  );
}
