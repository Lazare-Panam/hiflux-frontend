import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import { BRAND, LINE, TINT } from "../configurator/styles";

export type PanelTabItem = { value: string; label: string; icon?: SvgIconComponent };

/**
 * The detail panel's tabs.
 * Desktop: one segmented bar, equal-width tabs with an icon on a light-blue
 * track; closed tabs are white cards with blue text, the open one solid blue.
 * Phones: a single row of section names that scrolls sideways, the section
 * being read underlined in blue (all sections are on the page; see DetailPanel).
 */
export default function PanelTabs({ label, items, value, onChange }: { label: string; items: PanelTabItem[]; value: string | undefined; onChange: (value: string) => void }) {
  const rowRef = useRef<HTMLDivElement>(null);

  // Phones: keep the lit section name in view as the reader scrolls down the page.
  useEffect(() => {
    const row = rowRef.current;
    const on = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!row || !on || row.scrollWidth <= row.clientWidth) return;
    // Instant: a smooth scroll here would cancel the page's smooth scroll to the section.
    row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  }, [value]);

  return (
    <Box sx={{ mx: { xs: -2, md: 0 }, py: { xs: 0, md: 1.5 }, bgcolor: "#fff", borderBottom: `1px solid ${LINE}`, boxShadow: { xs: "0 6px 12px -10px rgba(0,40,90,0.25)", md: "none" } }}>
      <Box
        ref={rowRef}
        role="tablist"
        aria-label={label}
        sx={{
          display: "flex",
          gap: { xs: 0, md: 0.5 },
          p: { xs: "0 8px", md: 0.5 },
          bgcolor: { xs: "#fff", md: TINT },
          border: { xs: "none", md: `1px solid ${LINE}` },
          borderRadius: { xs: 0, md: "10px" },
          overflowX: { xs: "auto", md: "visible" },
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {items.map(({ value: v, label: text, icon: Icon }) => {
          const on = v === value;
          return (
            <Box
              key={v}
              component="button"
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onChange(v)}
              sx={{
                flex: { xs: "0 0 auto", md: "1 0 auto" },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.75,
                px: 1.5,
                py: { xs: 0, md: 1.1 },
                height: { xs: 52, md: "auto" },
                cursor: "pointer",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: "0.86rem",
                whiteSpace: "nowrap",
                minWidth: 0,
                transition: "background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, color 0.15s ease",
                // Phones: plain names, the current one blue with a thick underline.
                border: { xs: "none", md: `1px solid ${on ? BRAND : LINE}` },
                borderBottom: { xs: `3px solid ${on ? BRAND : "transparent"}`, md: `1px solid ${on ? BRAND : LINE}` },
                borderRadius: { xs: 0, md: "7px" },
                bgcolor: { xs: "transparent", md: on ? BRAND : "#fff" },
                color: { xs: on ? BRAND : "text.secondary", md: on ? "#fff" : BRAND },
                boxShadow: { xs: "none", md: on ? "0 4px 14px rgba(0,114,188,0.28)" : "0 1px 2px rgba(0,40,90,0.08)" },
                "&:hover": on ? {} : { color: BRAND, borderColor: { md: BRAND }, boxShadow: { md: "0 3px 10px rgba(0,114,188,0.18)" } },
                "&:focus": { outline: "none" },
                "&:focus-visible": { outline: `2px solid ${BRAND}`, outlineOffset: -2 },
              }}
            >
              {Icon && <Icon sx={{ fontSize: 18 }} />}
              {text}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
