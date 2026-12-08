"use client";

/**
 * The row of category tabs across the top of the Products menu
 * (Valves | Fittings | Tubing | Unions | Regulators). Hovering a tab tells
 * the parent which one is active; clicking it opens that category page.
 */
import Link from "next/link";
import { Box } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import type { MegaMenuColumn } from "../navData";
import { LINE } from "./styles";

type Props = {
  columns: MegaMenuColumn[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onNavigate?: () => void;
};

/** Pale blue fade used for the active and hovered tab. */
const TAB_HIGHLIGHT = "linear-gradient(180deg, rgba(0,114,188,0.07) 0%, rgba(0,114,188,0.2) 100%)";

export default function CategoryTabs({ columns, activeIndex, onSelect, onNavigate }: Props) {
  return (
    <Box sx={{ bgcolor: "#fff", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
      <Box
        sx={{
          maxWidth: "1280px",
          mx: "auto",
          px: { md: 4 },
          display: "grid",
          // One equal-width column per tab.
          gridTemplateColumns: `repeat(${columns.length}, 1fr)`,
        }}
      >
        {columns.map((col, i) => {
          const isActive = i === activeIndex;
          return (
            <Box
              key={col.heading}
              component={Link}
              href={col.href}
              onClick={onNavigate}
              onMouseEnter={() => onSelect(i)}
              onFocus={() => onSelect(i)}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
                py: 1.25,
                px: 1,
                textAlign: "center",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: isActive ? "primary.main" : "primary.dark",
                background: isActive ? TAB_HIGHLIGHT : "transparent",
                borderLeft: i === 0 ? "none" : `1px solid ${LINE}`,
                // Blue line along the bottom of the active tab.
                boxShadow: isActive ? "inset 0 -3px 0 #0072BC" : "none",
                transition: "background 0.2s ease, color 0.15s ease, box-shadow 0.2s ease",
                "&:hover": { background: TAB_HIGHLIGHT },
                "&:active": { background: "rgba(0,114,188,0.26)" },
              }}
            >
              {col.heading}
              <KeyboardArrowDownIcon
                sx={{
                  fontSize: 16,
                  transition: "transform 0.2s ease",
                  transform: isActive ? "rotate(180deg)" : "none",
                }}
              />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
