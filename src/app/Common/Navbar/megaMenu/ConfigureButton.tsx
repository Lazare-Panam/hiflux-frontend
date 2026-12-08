"use client";

/** The solid blue "Configure Needle Valve →" (or "View ...") button. */
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE } from "./styles";

type Props = {
  href: string;
  /** e.g. "Configure Needle Valve" */
  text: string;
  onNavigate?: () => void;
};

export default function ConfigureButton({ href, text, onNavigate }: Props) {
  return (
    <Box
      component={Link}
      href={href}
      onClick={onNavigate}
      sx={{
        alignSelf: "flex-start",
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        px: 2.25,
        py: 1.1,
        mt: 2.5,
        borderRadius: "3px",
        bgcolor: BLUE,
        color: "#fff",
        fontSize: "0.9rem",
        fontWeight: 700,
        textDecoration: "none",
        boxShadow: "0 6px 14px rgba(0,114,188,0.25)",
        transition: "background-color 0.15s ease",
        "&:hover": { bgcolor: "#00539B" },
        "&:hover svg": { transform: "translateX(3px)" },
      }}
    >
      {text}
      <ArrowForwardIcon sx={{ fontSize: 17, transition: "transform 0.15s ease" }} />
    </Box>
  );
}
