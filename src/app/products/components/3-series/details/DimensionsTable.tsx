"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import type { Dimensions } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND, CARD_RADIUS, CONTROL_RADIUS, LINE, MONO, TINT } from "../configurator/styles";
import { dimensionsView, isPickedRow, valueLabel, type LocalPicks } from "./dimensionsLogic";
import SizeTable from "./SizeTable";
import ShowingFor from "./ShowingFor";

// Every drawing gets the same height, so single drawings and the wider
// "normal + panel" pairs come out the same scale (HIFLUX's GIFs are small,
// so this height is about as far as they enlarge before blurring).
// Fills the width up to 560 px but never taller than 220/290 px, so a tall drawing keeps
// its height and a wide, low one (check valves) isn't blown up to that height.
const imageSx = { display: "block", mx: "auto", width: "100%", maxWidth: 560, height: "auto", maxHeight: { xs: 220, md: 290 }, objectFit: "contain" } as const;

type Props = {
  /** The family's dimension data. */
  dims: Dimensions;
  /** The configurator's current choices. */
  selection: Record<string, string>;
  /** Picks a whole model in the configurator (a table row was clicked). */
  onPickModel?: (choices: Record<string, string>) => void;
};

/**
 * The dimension drawing and size table for the model the configurator is on
 * (its body type and pressure; a family's `start` model before anything is
 * picked). Choices are made only in the configurator; the model matching every
 * choice is highlighted in the table. When one choice covers models with
 * different drawings (e.g. tube and NPT female), a switch shows one drawing at
 * a time. Models the maker publishes no sizes for show "Dimensions on request".
 * Which drawing to show is decided in dimensionsLogic.ts.
 */
export default function DimensionsTable({ dims, selection, onPickModel }: Props) {
  const { sizeOption } = dims;
  const [local, setLocal] = useState<LocalPicks>({});
  const { tab, filter, groups, shown, onRequest } = dimensionsView(dims, selection, local);
  type Row = Dimensions["rows"][number];
  const isPicked = (r: Row) => isPickedRow(dims, r, selection);
  const canPick = (r: Row) => Boolean(onPickModel) && r.configurable !== false;
  const tabLabel = dims.tabs.find((t) => t.value === tab)?.label ?? tab;

  return (
    <DetailSection eyebrow="Sizes" title={dims.title} sub={dims.sub}>
      <ShowingFor values={filter ? [tabLabel, valueLabel(filter)] : [tabLabel]} />

      {groups.length > 1 && (
        <Box role="tablist" aria-label="Connection" sx={{ display: { xs: "grid", sm: "inline-flex" }, flexWrap: "wrap", gap: 0.5, p: 0.5, mb: 2.5, borderRadius: "6px", bgcolor: TINT, border: `1px solid ${LINE}` }}>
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
                sx={{ border: 0, borderRadius: "4px", px: 1.75, py: 0.9, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: "0.86rem", textAlign: "left", bgcolor: on ? "#fff" : "transparent", color: on ? BRAND : "text.secondary", boxShadow: on ? "0 2px 8px rgba(0,0,0,0.08)" : "none" }}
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
            {/* Only the dimension drawing: the model's photo is the page's main photo, on the left. */}
            <Box component="img" src={shown.drawing.src} alt={shown.drawing.alt} loading="lazy" sx={imageSx} />
            {shown.drawing.notes && (
              <Box component="ul" sx={{ m: 0, pl: 2.25, color: "text.secondary", fontSize: "0.86rem", lineHeight: 1.7 }}>
                {shown.drawing.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </Box>
            )}

            <SizeTable group={shown} sizeOption={sizeOption} isPicked={isPicked} canPick={canPick} onPickModel={onPickModel} ports={dims.ports} />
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

      {/* What the letters mean, once for every drawing: a tinted key so it reads as part of the drawing. */}
      <Box sx={{ mt: 3, p: { xs: 2, md: 2.5 }, bgcolor: TINT, border: `1px solid ${LINE}`, borderLeft: `3px solid ${BRAND}`, borderRadius: CONTROL_RADIUS, fontSize: "0.82rem", lineHeight: 1.6 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(auto-fit, minmax(220px, 1fr))" }, gap: 1.25 }}>
          {dims.legend.map((n) => {
            const [key, ...rest] = n.split(":");
            return (
              <Box key={n} sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
                <Box component="span" sx={{ flexShrink: 0, minWidth: 30, textAlign: "center", px: 0.75, py: 0.1, bgcolor: BRAND, color: "#fff", fontFamily: MONO, fontWeight: 700, fontSize: "0.75rem", borderRadius: CONTROL_RADIUS }}>{key.trim()}</Box>
                <Box component="span" sx={{ color: "text.primary" }}>{rest.join(":").trim()}</Box>
              </Box>
            );
          })}
        </Box>
        <Box sx={{ mt: 1.75, pt: 1.5, borderTop: `1px dashed ${LINE}`, color: "text.secondary", fontSize: "0.78rem" }}>
          {dims.notes.join(" ")}
          {dims.portDrawings && (
            <>
              {" "}Port, gland, collar and nipple drawings for each port code:{" "}
              <Box component="a" href={dims.portDrawings} target="_blank" rel="noopener noreferrer" sx={{ color: BRAND, fontWeight: 700 }}>
                see the Port Type pages of the datasheet
              </Box>
              .
            </>
          )}
        </Box>
      </Box>
    </DetailSection>
  );
}
