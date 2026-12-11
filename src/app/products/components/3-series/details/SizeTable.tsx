import { Fragment } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import type { DimensionRow, PortType } from "@/app/products/data/seriesDetails";
import { BRAND, CARD_RADIUS, LINE, MONO, TINT } from "../configurator/styles";
import type { DimensionGroup } from "./dimensionsLogic";

type Props = {
  group: DimensionGroup;
  /** The configurator option shown as its own column, e.g. "Tube Size". */
  sizeOption: string;
  /** The model the configurator points at. */
  isPicked: (r: DimensionRow) => boolean;
  /** Whether clicking this row can pick its model in the configurator. */
  canPick: (r: DimensionRow) => boolean;
  onPickModel?: (choices: Record<string, string>) => void;
  /** What each port code means, shown under the code. */
  ports?: Record<string, PortType>;
  /** Heading of the orifice column. */
  orificeLabel?: string;
  /** Heading of the outlet column (default "Outlet"). */
  outletLabel?: string;
  /** Heading of the port column (default "Port"). */
  portLabel?: string;
  /** A model's own page: part numbers the configurator can't pick link there instead. */
  modelHref?: (partNumber: string) => string;
  /** Move values every model shares out of the table, into one line above it. */
  collapseShared?: boolean;
};

// Solid colours for the pinned Part No. cell (it covers the columns scrolling under it).
const PICKED = "#ebf4fa";
const PICKED_HOVER = "#e0eef8";
/** The Part No. column stays put while a wide table scrolls sideways. */
const pinned = { position: "sticky", left: 0, zIndex: 1, boxShadow: `inset -1px 0 0 ${LINE}` } as const;

const cadLink = { color: BRAND, fontWeight: 700, textDecoration: "none", "&:hover": { textDecoration: "underline" } } as const;

/** HIFLUX's CAD files for one model: 2D drawing and 3D model, where they exist. */
function CadCell({ row }: { row: DimensionRow }) {
  // One per line, so the column stays narrow.
  const files = [row.cad?.pdf && { href: row.cad.pdf, label: "2D PDF" }, row.cad?.step && { href: row.cad.step, label: "3D STEP" }].filter(Boolean) as { href: string; label: string }[];
  if (files.length === 0) return <td>–</td>;
  return (
    <td onClick={(e) => e.stopPropagation()}>
      {files.map((f, i) => (
        <Box component="a" key={f.label} href={f.href} download aria-label={`${f.label} for ${row.partNumber}`} sx={{ ...cadLink, display: "block", lineHeight: 1.5, mt: i > 0 ? 0.25 : 0 }}>
          {f.label}
        </Box>
      ))}
    </td>
  );
}

/** The port code, with its thread under it and the rest on hover. */
function PortCell({ code, port }: { code: string; port?: PortType }) {
  if (!port) return <td>{code}</td>;
  const hint = [port.connection, port.thread, port.glandHex && `gland ${port.glandHex} mm hex`].filter(Boolean).join(", ");
  return (
    <td title={hint}>
      {code}
      <Box component="span" className="no-caps" sx={{ display: "block", fontSize: "0.7rem", color: "text.secondary", lineHeight: 1.3 }}>
        {port.thread}
      </Box>
    </td>
  );
}

/** One column of the size table: its heading, its plain value (to spot values every model shares) and how its cell looks. */
type Col = { key: string; head: string; letter?: boolean; value: (r: DimensionRow) => string; cell?: (r: DimensionRow) => React.ReactNode };

/**
 * The size table for one drawing (part of DimensionsTable): part number,
 * size, port, Cv, orifice, then the drawing's letters under a grouped
 * "Dimensions (mm)" heading, and the block thickness. Cv and block only when the models have them. Clicking a row picks that model above.
 * With `collapseShared`, values every model in the table shares move to one
 * line above it, so a wide table of near-identical models (relief valves)
 * fits the panel with only the columns that differ.
 */
export default function SizeTable({ group, sizeOption, isPicked, canPick, onPickModel, ports, orificeLabel = "Orifice", portLabel = "Port", outletLabel = "Outlet", modelHref, collapseShared = false }: Props) {
  const size = (r: DimensionRow) => r.size!;
  const all: Col[] = [
    { key: "size", head: sizeOption, value: (r) => r.match[sizeOption] ?? "" },
    { key: "port", head: ports ? `${portLabel} / Thread` : portLabel, value: (r) => size(r).port, cell: (r) => <PortCell code={size(r).port} port={ports?.[size(r).port]} /> },
    ...(group.hasOutlet ? [{ key: "outlet", head: outletLabel, value: (r: DimensionRow) => size(r).outlet ?? "–" }] : []),
    ...(group.hasRange ? [{ key: "range", head: "Set Range (psi)", value: (r: DimensionRow) => size(r).range ?? "–" }] : []),
    ...(group.hasCv ? [{ key: "cv", head: "Cv", value: (r: DimensionRow) => size(r).cv ?? "–" }] : []),
    ...(group.hasOrifice ? [{ key: "orifice", head: orificeLabel, value: (r: DimensionRow) => size(r).orifice ?? "–" }] : []),
    ...group.letters.map((l) => ({ key: `dim-${l}`, head: l, letter: true, value: (r: DimensionRow) => size(r).dims[l] ?? "–" })),
    ...(group.hasBlock ? [{ key: "block", head: "Block", value: (r: DimensionRow) => size(r).block ?? "–" }] : []),
  ];
  const sharedOf = (c: Col) => collapseShared && group.rows.length > 1 && group.rows.every((r) => c.value(r) === c.value(group.rows[0]));
  const shared = all.filter(sharedOf);
  const cols = all.filter((c) => !sharedOf(c));
  const before = cols.filter((c) => !c.letter && c.key !== "block");
  const letters = cols.filter((c) => c.letter);
  const after = cols.filter((c) => c.key === "block");
  const first = group.rows[0];
  // A shared port shows its thread too, e.g. "H6009 (1-1/8"-12 UNF)".
  const sharedText = (c: Col) => (c.key === "port" && ports?.[c.value(first)] ? `${c.value(first)} (${ports[c.value(first)].thread})` : c.value(first));
  return (
    <>
      {group.rows.some(canPick) && (
        <Typography sx={{ fontSize: "0.82rem", color: "text.secondary", mb: -1 }}>Click A Part Number To Configure That Model.</Typography>
      )}
      {shared.length > 0 && (
        <Box sx={{ border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS, bgcolor: TINT, px: 2, py: 1.5 }}>
          <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: BRAND, mb: 0.75 }}>Same For Every Model Below (Sizes In <span className="no-caps">mm</span>)</Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
            {shared.map((c) => (
              <Box key={c.key} component="span" sx={{ fontSize: "0.8rem", bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: "4px", px: 1, py: 0.25, whiteSpace: "nowrap" }}>
                <Box component="span" sx={{ color: "text.secondary" }}>{c.head}: </Box>
                <Box component="span" className="no-caps" sx={{ fontWeight: 700 }}>{sharedText(c)}</Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}
      <Box sx={{ overflowX: "auto", border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS }}>
        <Box component="table" sx={{ borderCollapse: "collapse", width: "100%", fontSize: letters.length > 15 ? "0.78rem" : "0.82rem", whiteSpace: "nowrap", "& th, & td": { px: letters.length > 15 ? 0.45 : letters.length > 10 ? 0.8 : 1.1, py: 1, textAlign: "center", borderBottom: `1px solid ${LINE}` }, "& th": { bgcolor: TINT, fontWeight: 700, color: BRAND, fontSize: "0.76rem" } }}>
          <thead>
            <tr>
              {[{ key: "part", head: "Part No." }, ...before].map((c) => (
                <Box component="th" key={c.key} scope="col" rowSpan={letters.length ? 2 : 1} sx={c.key === "part" ? { ...pinned, zIndex: 2 } : undefined}>
                  {c.head}
                </Box>
              ))}
              {letters.length > 0 && (
                <Box component="th" scope="colgroup" colSpan={letters.length} className="no-caps" sx={{ color: `${BRAND} !important`, borderLeft: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` }}>
                  Dimensions (mm)
                </Box>
              )}
              {after.map((c) => (
                <th key={c.key} scope="col" rowSpan={letters.length ? 2 : 1}>
                  {c.head}
                </th>
              ))}
              {group.hasCad && (
                <th scope="col" rowSpan={letters.length ? 2 : 1}>
                  CAD
                </th>
              )}
            </tr>
            {letters.length > 0 && (
              <tr>
                {letters.map((c) => (
                  <th key={c.key} scope="col">
                    {c.head}
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody>
            {group.rows.map((r) => {
              // Highlight the chosen model only when it stands out among several.
              const on = group.rows.length > 1 && isPicked(r);
              // Clicking a row picks that model in the configurator; the part
              // number is the row's button, so keyboards can reach it too.
              const pick = canPick(r) ? () => onPickModel?.(r.match) : undefined;
              return (
                <Box
                  component="tr"
                  key={r.partNumber}
                  onClick={pick}
                  sx={{ bgcolor: on ? "rgba(0,114,188,0.08)" : "transparent", "& td": on ? { fontWeight: 700 } : {}, ...(pick && { cursor: "pointer", "&:hover": { bgcolor: on ? "rgba(0,114,188,0.12)" : TINT } }) }}
                >
                  <Box component="td" className="no-caps" sx={{ ...pinned, bgcolor: on ? PICKED : "#fff", "tr:hover > &": pick ? { bgcolor: on ? PICKED_HOVER : TINT } : {}, fontFamily: MONO, fontWeight: 700, color: BRAND, textAlign: "left !important" }}>
                    {pick ? (
                      <Box
                        component="button"
                        type="button"
                        aria-label={`Configure ${r.partNumber}`}
                        onClick={(e: React.MouseEvent) => {
                          e.stopPropagation();
                          pick();
                        }}
                        sx={{ all: "unset", cursor: "pointer", "&:hover, &:focus-visible": { textDecoration: "underline" }, "&:focus-visible": { outline: `2px solid ${BRAND}`, outlineOffset: 2, borderRadius: "3px" } }}
                      >
                        {r.partNumber}
                      </Box>
                    ) : modelHref ? (
                      <Box component={Link} href={modelHref(r.partNumber)} aria-label={`${r.partNumber}: model page`} sx={{ color: "inherit", textDecoration: "none", "&:hover, &:focus-visible": { textDecoration: "underline" } }}>
                        {r.partNumber}
                      </Box>
                    ) : (
                      r.partNumber
                    )}
                  </Box>
                  {[...before, ...letters, ...after].map((c) => (c.cell ? <Fragment key={c.key}>{c.cell(r)}</Fragment> : <td key={c.key}>{c.value(r)}</td>))}
                  {group.hasCad && <CadCell row={r} />}
                </Box>
              );
            })}
          </tbody>
        </Box>
      </Box>
    </>
  );
}
