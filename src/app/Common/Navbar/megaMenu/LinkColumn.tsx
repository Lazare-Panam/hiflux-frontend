"use client";

/**
 * A simple column: a heading and a list of links under it.
 * Used by the menus that don't need the big "shop by" layout.
 */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import type { NavLink } from "../navData";
import { headingSx } from "./styles";

type Props = {
  heading: string;
  links: NavLink[];
  /** Called when a link is clicked, so the menu can close. */
  onNavigate?: () => void;
};

export default function LinkColumn({ heading, links, onNavigate }: Props) {
  return (
    <Box>
      <Typography sx={headingSx}>{heading}</Typography>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {links.map((link) => (
          <Box
            key={link.href + link.label}
            // External links (e.g. the PDF catalogue) are a normal <a> that
            // opens in a new tab; our own pages use Next's <Link>.
            component={link.external ? "a" : Link}
            href={link.href}
            onClick={onNavigate}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            sx={{
              py: 0.85,
              fontSize: "0.95rem",
              color: "text.primary",
              textDecoration: "none",
              transition: "color 0.15s ease, transform 0.15s ease",
              "&:hover": { color: "primary.main", transform: "translateX(3px)" },
            }}
          >
            {link.label}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
