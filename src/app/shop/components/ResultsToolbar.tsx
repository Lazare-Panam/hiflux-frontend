"use client";

/** Above the results: "1,234 parts in Valves", the "Priced online only" tick box, sort and grid/list switch. */
import { Box, Typography, MenuItem, Select, IconButton } from "@mui/material";
import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import { BLUE } from "@/theme/brand";
import { LINE, SORTS } from "./shopData";

type Props = {
  /** How many parts match the filters. */
  count: number;
  /** Name of the picked category/series, if any. */
  catLabel?: string;
  seriesLabel?: string;
  pricedOnly: boolean;
  onPricedOnlyChange: (on: boolean) => void;
  sort: string;
  onSortChange: (sort: string) => void;
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
};

export default function ResultsToolbar({ count, catLabel, seriesLabel, pricedOnly, onPricedOnlyChange, sort, onSortChange, view, onViewChange }: Props) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, mb: 2, flexWrap: "wrap" }}>
      <Typography sx={{ fontSize: "0.9rem", color: "text.secondary" }}>
        <Box component="span" sx={{ fontWeight: 800, color: "text.primary" }}>{count.toLocaleString("en-GB")}</Box> {count === 1 ? "part" : "parts"}
        {catLabel && <> in <Box component="span" sx={{ fontWeight: 700, color: "text.primary" }}>{seriesLabel ?? catLabel}</Box></>}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
        <Box
          component="label"
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.25, height: 40, border: `1px solid ${pricedOnly ? BLUE : LINE}`, borderRadius: "8px", bgcolor: pricedOnly ? "rgba(0,114,188,0.06)" : "#fff", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", userSelect: "none" }}
        >
          <input type="checkbox" checked={pricedOnly} onChange={(e) => onPricedOnlyChange(e.target.checked)} style={{ accentColor: BLUE, width: 16, height: 16 }} />
          Priced online only
        </Box>
        <Select size="small" value={sort} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort products" sx={{ bgcolor: "#fff", borderRadius: "8px", fontSize: "0.85rem", minWidth: 180 }}>
          {Object.entries(SORTS).map(([k, v]) => (
            <MenuItem key={k} value={k} sx={{ fontSize: "0.88rem" }}>Sort: {v.label}</MenuItem>
          ))}
        </Select>
        <Box sx={{ display: "flex", border: `1px solid ${LINE}`, borderRadius: "8px", bgcolor: "#fff" }}>
          <IconButton size="small" aria-label="Grid view" onClick={() => onViewChange("grid")} sx={{ borderRadius: "8px", color: view === "grid" ? BLUE : "text.secondary" }}>
            <GridViewIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" aria-label="List view" onClick={() => onViewChange("list")} sx={{ borderRadius: "8px", color: view === "list" ? BLUE : "text.secondary" }}>
            <ViewListIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
