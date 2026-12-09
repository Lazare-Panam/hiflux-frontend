"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import type { Dimensions } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND, CARD_RADIUS, CONTROL_RADIUS, LINE, MONO, TINT, cardSx } from "../configurator/styles";
import { dimensionsView, isPickedRow, valueLabel, type LocalPicks } from "./dimensionsLogic";
import SizeTable from "./SizeTable";
import UnderlineTabs from "./UnderlineTabs";

/** White framed box that fits a photo or drawing inside it. */
const imageBoxSx = { border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS, bgcolor: "#fff", height: { xs: 240, md: 300 }, display: "flex", alignItems: "center", justifyContent: "center", p: 1.5 } as const;
const imageSx = { maxWidth: "100%", maxHeight: "100%", objectFit: "contain" } as const;

type Props = {
  /** Band colour, set by SeriesDetails. */
  bg: string;
  dims: Dimensions;
  /** The configurator's current choices. */
  selection: Record<string, string>;
  /** Picks a value in the configurator (keeps both in step). */
  onSelect?: (option: string, value: string) => void;
  /** Picks a whole model in the configurator (a table row was clicked). */
  onPickModel?: (choices: Record<string, string>) => void;
};

/**
 * Dimension drawings and size tables. The body-type tabs and pressure chips
 * follow the configurator (and set it when clicked); the model matching every
 * choice is highlighted. When one choice covers models with different drawings
 * (e.g. tube and NPT female), a switch shows one drawing at a time. Models the
 * maker publishes no sizes for show "Dimensions on request".
 * Which tab, chip and drawing to show is decided in dimensionsLogic.ts.
 */
export default function DimensionsTable({ dims, bg, selection, onSelect, onPickModel }: Props) {
  const { tabOption, filterOption, sizeOption } = dims;
  const [local, setLocal] = useState<LocalPicks>({});
  const { tab, filters, filter, groups, shown, onRequest } = dimensionsView(dims, selection, local);
  type Row = Dimensions["rows"][number];
  const isPicked = (r: Row) => isPickedRow(dims, r, selection);
  const canPick = (r: Row) => Boolean(onPickModel) && r.configurable !== false;

  const pickTab = (v: string) => {
    setLocal((l) => ({ ...l, tab: v }));
    onSelect?.(tabOption, v);
  };
  const pickFilter = (v: string) => {
    setLocal((l) => ({ ...l, filter: v }));
    onSelect?.(filterOption, v);
  };

  return (
    <DetailSection bg={bg} eyebrow="Sizes" title={dims.title} sub={dims.sub}>

      <Box sx={cardSx}>
        <UnderlineTabs label={tabOption} items={dims.tabs} value={tab} onChange={pickTab} />

        <Box sx={{ p: { xs: 2, md: 3.5 } }}>
          {/* Pressure chips */}
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mb: 3 }}>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "text.secondary", mr: 0.5 }}>{filterOption}</Typography>
            {filters.map((f) => {
              const on = f === filter;
              return (
                <Box
                  key={f}
                  component="button"
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickFilter(f)}
                  sx={{ border: `1px solid ${on ? BRAND : LINE}`, bgcolor: on ? BRAND : "#fff", color: on ? "#fff" : "text.primary", borderRadius: CONTROL_RADIUS, px: 1.75, py: 0.6, fontFamily: "inherit", fontWeight: 600, fontSize: "0.84rem", cursor: "pointer" }}
                >
                  {valueLabel(f)}
                </Box>
              );
            })}
          </Box>

          {groups.length > 1 && (
            <Box role="tablist" aria-label="Connection" sx={{ display: "inline-flex", flexWrap: "wrap", gap: 0.5, p: 0.5, mb: 2.5, borderRadius: "6px", bgcolor: TINT, border: `1px solid ${LINE}` }}>
              {groups.map((g) => {
                const on = g === shown;
                return (
                  <Box
                    key={g.key}
                    component="button"
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setLocal((l) => ({ ...l, group: g.key }))}
                    sx={{ border: 0, borderRadius: "4px", px: 1.75, py: 0.9, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: "0.86rem", bgcolor: on ? "#fff" : "transparent", color: on ? BRAND : "text.secondary", boxShadow: on ? "0 2px 8px rgba(0,0,0,0.08)" : "none" }}
                  >
                    {g.label}
                  </Box>
                );
              })}
            </Box>
          )}

          <Box sx={{ display: "grid", gap: 4 }}>
            {shown && (
              <Box sx={{ display: "grid", gap: 2 }}>
                {/* Photo and drawing side by side (as on HIFLUX's spec pages); the drawing fills the row when there is no photo. */}
                <Box sx={{ display: "grid", gap: { xs: 1.5, md: 2.5 }, gridTemplateColumns: { xs: "1fr", sm: shown.photo ? "repeat(2, minmax(0, 1fr))" : "minmax(0, 1fr)" } }}>
                  {shown.photo && (
                    <Box sx={imageBoxSx}>
                      <Box component="img" src={shown.photo} alt={shown.drawing.alt.replace(" dimension drawing", "")} loading="lazy" sx={imageSx} />
                    </Box>
                  )}
                  <Box sx={imageBoxSx}>
                    <Box component="img" src={shown.drawing.src} alt={shown.drawing.alt} loading="lazy" sx={imageSx} />
                  </Box>
                </Box>
                {shown.drawing.notes && (
                  <Box component="ul" sx={{ m: 0, pl: 2.25, color: "text.secondary", fontSize: "0.86rem", lineHeight: 1.7 }}>
                    {shown.drawing.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </Box>
                )}

                <SizeTable group={shown} sizeOption={sizeOption} isPicked={isPicked} canPick={canPick} onPickModel={onPickModel} />
              </Box>
            )}

            {onRequest.length > 0 && (
              <Box sx={{ border: `1px dashed ${LINE}`, borderRadius: CARD_RADIUS, p: 2.25, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5, bgcolor: "#FAFCFE" }}>
                <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>Dimensions on request:</Typography>
                {onRequest.map((r) => (
                  <Box key={r.partNumber} className="no-caps" sx={{ fontFamily: MONO, fontWeight: 700, fontSize: "0.82rem", color: isPicked(r) ? "#fff" : BRAND, bgcolor: isPicked(r) ? BRAND : "rgba(0,114,188,0.08)", px: 1, py: 0.25, borderRadius: "6px" }}>
                    {r.partNumber}
                  </Box>
                ))}
                <Box component={Link} href="/contact" sx={{ ml: { sm: "auto" }, fontWeight: 700, fontSize: "0.86rem", color: BRAND, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                  Ask Us For The Drawing →
                </Box>
              </Box>
            )}
          </Box>

          {/* What the letters mean, once for every drawing. */}
          <Box sx={{ mt: 3, pt: 2.5, borderTop: `1px solid ${LINE}`, color: "text.secondary", fontSize: "0.8rem", lineHeight: 1.7 }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 3, rowGap: 0.5 }}>
              {dims.legend.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </Box>
            <Box sx={{ mt: 0.75 }}>{dims.notes.join(" ")}</Box>
          </Box>
        </Box>
      </Box>
    </DetailSection>
  );
}
