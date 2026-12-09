"use client";

import { Box, ButtonBase, Typography } from "@mui/material";
import type { ConfiguratorOption } from "@/api/useSeriesCatalog";
import { sortOptionValues } from "./optionSort";
import type { Selection } from "./configuratorLogic";
import { BRAND, CONTROL_RADIUS } from "./styles";

/**
 * "Configure your valve": a progress bar, then one row of round buttons per
 * option. Values that can't be combined with the current choices are crossed out.
 */
export default function OptionPicker({
  noun,
  options,
  selection,
  onToggle,
}: {
  noun: string;
  options: ConfiguratorOption[];
  selection: Selection;
  onToggle: (optionName: string, value: string) => void;
}) {
  const selectedCount = Object.keys(selection).length;
  return (
    <>
      <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", mb: 2.5 }}>
        <Typography component="h2" sx={{ fontSize: "1.2rem", fontWeight: 800 }}>Configure your {noun}</Typography>
        <Typography sx={{ fontSize: "0.82rem", color: "text.secondary" }}>
          {selectedCount} of {options.length} chosen
        </Typography>
      </Box>
      <Box sx={{ height: 4, borderRadius: 2, bgcolor: "rgba(0,0,0,0.07)", mb: 3, overflow: "hidden" }}>
        <Box sx={{ height: "100%", width: `${options.length ? (selectedCount / options.length) * 100 : 0}%`, bgcolor: BRAND, transition: "width 0.3s ease" }} />
      </Box>

      {options.map((o) => (
        <Box key={o.filterId} sx={{ mb: 3 }}>
          <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, mb: 1.25 }}>
            {o.name}
            {selection[o.name] && (
              <Box component="span" sx={{ color: "text.secondary", fontWeight: 500 }}> · {selection[o.name]}</Box>
            )}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {sortOptionValues(o.values).map((v) => {
              const selected = selection[o.name] === v.value;
              const available = v.available;
              return (
                <ButtonBase
                  key={v.value}
                  focusRipple
                  disabled={!available}
                  onClick={available ? () => onToggle(o.name, v.value) : undefined}
                  sx={{
                    minWidth: 64,
                    px: 2.25,
                    py: 1.15,
                    borderRadius: CONTROL_RADIUS,
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    border: "1.5px solid",
                    borderColor: selected ? BRAND : "rgba(0,0,0,0.14)",
                    bgcolor: selected ? BRAND : "#fff",
                    color: selected ? "#fff" : "text.primary",
                    transition: "all 0.15s ease",
                    opacity: available ? 1 : 0.35,
                    textDecoration: available ? "none" : "line-through",
                    "&:hover": available ? { borderColor: BRAND } : {},
                  }}
                >
                  {v.value}
                </ButtonBase>
              );
            })}
          </Box>
        </Box>
      ))}
    </>
  );
}
