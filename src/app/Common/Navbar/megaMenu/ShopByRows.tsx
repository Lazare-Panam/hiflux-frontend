"use client";

/**
 * The big "By Pressure / By Size / By Type" rows in the middle of the
 * Products menu. Each row opens the configurator at that step.
 * While the data is loading, three grey placeholder boxes are shown instead.
 */
import Link from "next/link";
import { Box } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE } from "./styles";
import { groupTitle, iconFor, type MenuGroup } from "./menuData";

type Props = {
  groups: MenuGroup[];
  isLoading: boolean;
  onNavigate?: () => void;
};

export default function ShopByRows({ groups, isLoading, onNavigate }: Props) {
  if (isLoading) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {[0, 1, 2].map((i) => <Box key={i} sx={{ height: 62, borderRadius: "6px", bgcolor: "rgba(0,0,0,0.04)" }} />)}
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      {groups.map((g) => {
        const Icon = iconFor(g.name);
        return (
          <Box
            key={g.name}
            component={Link}
            href={g.href}
            onClick={onNavigate}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.75,
              px: 1.5,
              py: 1.1,
              borderRadius: "6px",
              border: "1px solid #E3ECF5",
              color: "text.primary",
              textDecoration: "none",
              transition: "border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease",
              "&:hover": { borderColor: BLUE, bgcolor: "rgba(0,114,188,0.04)", boxShadow: "0 6px 16px rgba(0,30,70,0.08)" },
              // On hover the icon box turns solid blue and the arrow nudges right.
              "&:hover .icon": { bgcolor: BLUE, color: "#fff" },
              "&:hover .go": { color: BLUE, transform: "translateX(3px)" },
            }}
          >
            {/* Icon on the left */}
            <Box className="icon" sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: "6px", display: "grid", placeItems: "center", bgcolor: "rgba(0,114,188,0.08)", color: BLUE, transition: "background-color 0.15s ease, color 0.15s ease" }}>
              <Icon sx={{ fontSize: 21 }} />
            </Box>
            {/* Title + one-line summary (cut off with "…" if too long) */}
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Box sx={{ fontWeight: 700, fontSize: "0.98rem", lineHeight: 1.3 }}>{g.links.length ? groupTitle(g.name) : g.name}</Box>
              <Box sx={{ fontSize: "0.83rem", color: "text.secondary", lineHeight: 1.4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.summary}</Box>
            </Box>
            {/* Arrow on the right */}
            <ArrowForwardIcon className="go" sx={{ fontSize: 19, color: "text.disabled", flexShrink: 0, transition: "color 0.15s ease, transform 0.15s ease" }} />
          </Box>
        );
      })}
    </Box>
  );
}
