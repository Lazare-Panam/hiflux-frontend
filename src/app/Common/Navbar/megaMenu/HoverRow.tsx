"use client";

/**
 * A row in the left "By Type" list that becomes the active one on hover or
 * keyboard focus (blue, with an arrow). With an href it is also a link;
 * without one it is just a button that selects the row.
 */
import Link from "next/link";
import { Box } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { BLUE } from "./styles";

type Props = {
  href?: string;
  label: string;
  /** Is this the row currently shown on the right? */
  on: boolean;
  onHover: () => void;
  onNavigate?: () => void;
};

export default function HoverRow({ href, label, on, onHover, onNavigate }: Props) {
  return (
    <Box
      {...(href ? { component: Link, href, onClick: onNavigate } : { component: "button", type: "button", onClick: onHover })}
      onMouseEnter={onHover}
      onFocus={onHover}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        py: 1.1,
        px: 1.5,
        border: 0,
        borderRadius: "3px",
        fontFamily: "inherit",
        fontSize: "0.98rem",
        fontWeight: on ? 700 : 500,
        color: on ? BLUE : "text.primary",
        bgcolor: on ? "rgba(0,114,188,0.08)" : "transparent",
        boxShadow: on ? `inset 3px 0 0 ${BLUE}` : "none",
        textAlign: "left",
        textDecoration: "none",
        cursor: "pointer",
        transition: "background-color 0.15s ease, color 0.15s ease",
      }}
    >
      {label}
      <ChevronRightIcon sx={{ fontSize: 20, opacity: on ? 1 : 0.25, transition: "opacity 0.15s ease" }} />
    </Box>
  );
}
