import { Box } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import { BRAND, LINE, TINT } from "../configurator/styles";

export type PanelTabItem = { value: string; label: string; icon?: SvgIconComponent };

/**
 * The detail panel's tabs as one segmented bar: equal-width tabs with an icon
 * on a light-blue track: closed tabs are white cards with blue text (clearly
 * buttons to tap), the open one solid brand blue. On phones the tabs sit in a 2 x 2 grid so none is cut off.
 */
export default function PanelTabs({ label, items, value, onChange }: { label: string; items: PanelTabItem[]; value: string | undefined; onChange: (value: string) => void }) {
  return (
    <Box sx={{ mx: { xs: -2, md: 0 }, px: { xs: 2, md: 1.5 }, py: { xs: 1, md: 1.5 }, bgcolor: "#fff", borderBottom: `1px solid ${LINE}`, boxShadow: { xs: "0 6px 12px -10px rgba(0,40,90,0.25)", md: "none" } }}>
      <Box role="tablist" aria-label={label} sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 0.5, p: 0.5, bgcolor: TINT, border: `1px solid ${LINE}`, borderRadius: "10px" }}>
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
                flex: "1 0 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.75,
                px: { xs: 1, md: 1.5 },
                py: { xs: 0.8, md: 1.1 },
                border: `1px solid ${on ? BRAND : LINE}`,
                borderRadius: "7px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: { xs: "0.8rem", md: "0.86rem" },
                whiteSpace: "nowrap",
                minWidth: 0,
                bgcolor: on ? BRAND : "#fff",
                color: on ? "#fff" : BRAND,
                boxShadow: on ? "0 4px 14px rgba(0,114,188,0.28)" : "0 1px 2px rgba(0,40,90,0.08)",
                transition: "background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease",
                "&:hover": on ? {} : { borderColor: BRAND, boxShadow: "0 3px 10px rgba(0,114,188,0.18)" },
                "&:focus": { outline: "none" },
                "&:focus-visible": { outline: `2px solid ${BRAND}`, outlineOffset: 2 },
              }}
            >
              {Icon && <Icon sx={{ fontSize: { xs: 16, md: 18 } }} />}
              {text}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
