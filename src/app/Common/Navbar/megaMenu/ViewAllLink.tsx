"use client";

/** The full-width "View All High Pressure Valves →" bar at the bottom of the panel. */
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import type { NavLink } from "../navData";
import { BLUE, LINE } from "./styles";

type Props = {
  link: NavLink;
  onNavigate?: () => void;
};

export default function ViewAllLink({ link, onNavigate }: Props) {
  return (
    <Box
      component={Link}
      href={link.href}
      onClick={onNavigate}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.75,
        py: 1.4,
        borderTop: `1px solid ${LINE}`,
        bgcolor: "#F7FAFC",
        color: BLUE,
        fontWeight: 700,
        fontSize: "0.92rem",
        textDecoration: "none",
        transition: "background-color 0.15s ease",
        "&:hover": { bgcolor: "rgba(0,114,188,0.08)" },
        "&:hover svg": { transform: "translateX(3px)" },
      }}
    >
      {link.label} <ArrowForwardIcon sx={{ fontSize: 17, transition: "transform 0.15s ease" }} />
    </Box>
  );
}
