"use client";

/**
 * "By Type" column for categories whose types have sub-types (e.g. Safety Valve →
 * Relief Valve, Safety Head, Rupture Disc). Only for sub-types that live on other
 * pages; options the series configurator already offers are not repeated here.
 */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import type { MegaMenuItem } from "../navData";
import { LINE, headingSx } from "./styles";

type Props = {
  items: MegaMenuItem[];
  onNavigate?: () => void;
};

export default function TypeGroupsColumn({ items, onNavigate }: Props) {
  return (
    <Box>
      <Typography sx={headingSx}>By Type</Typography>
      <Box>
        {items.map((it) => (
          <Box key={it.href + it.label} sx={{ pb: it.subItems?.length ? 1 : 0 }}>
            {/* The type itself */}
            <Box
              component={Link}
              href={it.href}
              onClick={onNavigate}
              sx={{
                display: "inline-block",
                py: 0.85,
                fontSize: "0.95rem",
                color: "text.primary",
                textDecoration: "none",
                transition: "color 0.15s ease, transform 0.15s ease",
                "&:hover": { color: "primary.main", transform: "translateX(3px)" },
              }}
            >
              {it.label}
            </Box>

            {/* Its sub-types, indented with a grey line on the left */}
            {!!it.subItems?.length && (
              <Box sx={{ display: "flex", flexDirection: "column", pl: 1.5, borderLeft: `2px solid ${LINE}` }}>
                {it.subItems.map((s) => (
                  <Box
                    key={s.href + s.label}
                    component={Link}
                    href={s.href}
                    onClick={onNavigate}
                    sx={{
                      py: 0.4,
                      fontSize: "0.85rem",
                      color: "text.secondary",
                      textDecoration: "none",
                      transition: "color 0.15s ease, transform 0.15s ease",
                      "&:hover": { color: "primary.main", transform: "translateX(3px)" },
                    }}
                  >
                    {s.label}
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
