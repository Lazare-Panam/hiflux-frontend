"use client";

import { Box, ButtonBase, Typography } from "@mui/material";
import TuneIcon from "@mui/icons-material/Tune";
import type { ConfiguratorOption } from "@/api/useSeriesCatalog";
import { sortOptionValues } from "./optionSort";
import type { OptionNotes, Selection } from "./configuratorLogic";
import { unitCaps, valueLabel } from "../details/dimensionsLogic";
import { BRAND, CONTROL_RADIUS, LINE, MONO, TINT } from "./styles";

/**
 * "Configure your valve": a progress bar, then one row of buttons per
 * option. Values that can't be combined with the current choices are crossed out.
 * A value that is the only one left for the other choices is filled in for
 * the visitor: light blue, and not a button (there is nothing else to pick).
 * Values with a note show their part-number code, and the picked one's note
 * appears under its row.
 */
export default function OptionPicker({
  noun,
  options,
  selection,
  onToggle,
  picked,
  notes = {},
}: {
  noun: string;
  options: ConfiguratorOption[];
  selection: Selection;
  onToggle: (optionName: string, value: string) => void;
  /** The visitor's own picks; a shown value not among them was filled in because it is the only one left. */
  picked: Selection;
  notes?: OptionNotes;
}) {
  const selectedCount = Object.keys(selection).length;
  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, mb: 2.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          <Box aria-hidden sx={{ width: 36, height: 36, borderRadius: "50%", bgcolor: BRAND, color: "#fff", display: "grid", placeItems: "center", flexShrink: 0 }}>
            <TuneIcon sx={{ fontSize: 20 }} />
          </Box>
          <Box>
            <Typography component="h2" sx={{ fontSize: "1.2rem", fontWeight: 800, lineHeight: 1.2 }}>Configure your {noun}</Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "text.secondary", mt: 0.25 }}>Pick an option in each row to build your part number.</Typography>
          </Box>
        </Box>
        <Typography sx={{ fontSize: "0.82rem", color: "text.secondary", flexShrink: 0 }}>
          {selectedCount} of {options.length} chosen
        </Typography>
      </Box>
      <Box sx={{ height: 4, borderRadius: 2, bgcolor: "rgba(0,0,0,0.07)", mb: 3, overflow: "hidden" }}>
        <Box sx={{ height: "100%", width: `${options.length ? (selectedCount / options.length) * 100 : 0}%`, bgcolor: BRAND, transition: "width 0.3s ease" }} />
      </Box>

      {options.map((o) => {
        const auto = selection[o.name] !== undefined && picked[o.name] === undefined;
        const note = notes[o.name]?.[selection[o.name]];
        const shownValue = (value: string) => o.values.find((v) => v.value === value)?.label ?? valueLabel(value);
        return (
        <Box key={o.filterId} sx={{ mb: 3 }}>
          <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, mb: 1.25 }}>
            {o.label ?? o.name}
            {selection[o.name] && (
              <Box component="span" sx={{ color: "text.secondary", fontWeight: 500 }}>
                {" "}· <span className={unitCaps(selection[o.name])}>{shownValue(selection[o.name])}</span>
                {auto && " (the only one for your other choices)"}
              </Box>
            )}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {sortOptionValues(o.values).map((v) => {
              const selected = selection[o.name] === v.value;
              const filledIn = selected && auto;
              const available = v.available && !filledIn;
              const code = notes[o.name]?.[v.value]?.code;
              return (
                <ButtonBase
                  key={v.value}
                  focusRipple
                  disabled={!available}
                  aria-pressed={selected}
                  onClick={() => onToggle(o.name, v.value)}
                  sx={{
                    minWidth: 64,
                    px: 2.25,
                    py: 1.15,
                    borderRadius: CONTROL_RADIUS,
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    border: "1.5px solid",
                    borderColor: selected ? BRAND : "rgba(0,0,0,0.14)",
                    bgcolor: filledIn ? TINT : selected ? BRAND : "#fff",
                    color: filledIn ? BRAND : selected ? "#fff" : "text.primary",
                    transition: "all 0.15s ease",
                    opacity: available || filledIn ? 1 : 0.35,
                    textDecoration: available || filledIn ? "none" : "line-through",
                    "&:hover": available ? { borderColor: BRAND } : {},
                  }}
                >
                  <span className={unitCaps(v.value)}>{v.label ?? valueLabel(v.value)}</span>
                  {code && (
                    <Box component="span" className="no-caps" sx={{ ml: 1, fontFamily: MONO, fontSize: "0.78rem", fontWeight: 700, opacity: selected ? 0.85 : 0.6 }}>
                      {code}
                    </Box>
                  )}
                </ButtonBase>
              );
            })}
          </Box>
          {note && (
            <Box sx={{ mt: 1.25, px: 1.75, py: 1.25, display: "flex", alignItems: "center", gap: 1.75, bgcolor: TINT, borderLeft: `3px solid ${BRAND}`, borderRadius: CONTROL_RADIUS, fontSize: "0.88rem", lineHeight: 1.55, color: "text.secondary" }}>
              {/* The type's flow pattern, so the description has a picture */}
              {note.image && (
                <Box component="img" src={note.image} alt={`${shownValue(selection[o.name])} flow pattern`} loading="lazy" sx={{ flexShrink: 0, width: 56, height: 56, objectFit: "contain", bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: CONTROL_RADIUS, p: 0.5 }} />
              )}
              <span>{note.text}</span>
            </Box>
          )}
        </Box>
        );
      })}
    </>
  );
}
