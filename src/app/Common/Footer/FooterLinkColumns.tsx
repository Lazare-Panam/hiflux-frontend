"use client";

/**
 * The footer's link columns. On phones each column folds away behind its
 * heading (tap to open, one at a time) to keep the footer short; from tablet
 * size up they are always open.
 */
import { useState } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FOOTER_COLUMNS } from "./footerData";

export default function FooterLinkColumns() {
  // Which column is open on phones (null = all closed).
  const [openCol, setOpenCol] = useState<string | null>(null);

  return (
    <>
      {FOOTER_COLUMNS.map((col) => (
        <Box key={col.heading} sx={{ borderBottom: { xs: "1px solid rgba(255,255,255,0.12)", sm: "none" } }}>
          <Typography
            component="button"
            type="button"
            aria-expanded={openCol === col.heading}
            onClick={() => setOpenCol(openCol === col.heading ? null : col.heading)}
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: "transparent",
              border: 0,
              p: 0,
              py: { xs: 1.5, sm: 0 },
              cursor: { xs: "pointer", sm: "default" },
              pointerEvents: { xs: "auto", sm: "none" },
              textAlign: "left",
              fontFamily: "inherit",
              color: "#fff",
              fontWeight: 700,
              fontSize: "0.8rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              mb: { xs: 0, sm: 2 },
            }}
          >
            {col.heading}
            <ExpandMoreIcon sx={{ display: { xs: "block", sm: "none" }, fontSize: 20, transition: "transform 0.2s ease", transform: openCol === col.heading ? "rotate(180deg)" : "none" }} />
          </Typography>
          <Box sx={{ display: { xs: openCol === col.heading ? "flex" : "none", sm: "flex" }, flexDirection: "column", gap: 1.1, pb: { xs: 2, sm: 0 } }}>
            {col.links.map((link) => (
              <Typography
                key={link.label}
                component={Link}
                href={link.href}
                sx={{
                  fontSize: "0.8rem",
                  lineHeight: 1.4,
                  color: "rgba(255,255,255,0.65)",
                  textDecoration: "none",
                  "&:hover": { color: "primary.light" },
                }}
              >
                {link.label}
              </Typography>
            ))}
          </Box>
        </Box>
      ))}
    </>
  );
}
