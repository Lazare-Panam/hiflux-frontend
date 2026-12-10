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

/**
 * The size table for one drawing (part of DimensionsTable): part number,
 * size, port, Cv, orifice, then the drawing's letters under a grouped
 * "Dimensions (mm)" heading, and the block thickness. Cv and block only when the models have them. Clicking a row picks that model above.
 */
export default function SizeTable({ group, sizeOption, isPicked, canPick, onPickModel, ports, orificeLabel = "Orifice" }: Props) {
  return (
    <>
      {group.rows.some(canPick) && (
        <Typography sx={{ fontSize: "0.82rem", color: "text.secondary", mb: -1 }}>Click A Part Number To Configure That Model.</Typography>
      )}
      <Box sx={{ overflowX: "auto", border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS }}>
        <Box component="table" sx={{ borderCollapse: "collapse", width: "100%", fontSize: "0.82rem", whiteSpace: "nowrap", "& th, & td": { px: group.letters.length > 10 ? 0.8 : 1.1, py: 1, textAlign: "center", borderBottom: `1px solid ${LINE}` }, "& th": { bgcolor: TINT, fontWeight: 700, color: BRAND, fontSize: "0.76rem" } }}>
          <thead>
            <tr>
              {["Part No.", sizeOption, ports ? "Port / Thread" : "Port", ...(group.hasCv ? ["Cv"] : []), orificeLabel].map((c) => (
                <Box component="th" key={c} scope="col" rowSpan={2} sx={c === "Part No." ? { ...pinned, zIndex: 2 } : undefined}>
                  {c}
                </Box>
              ))}
              <Box component="th" scope="colgroup" colSpan={group.letters.length} className="no-caps" sx={{ color: `${BRAND} !important`, borderLeft: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` }}>
                Dimensions (mm)
              </Box>
              {group.hasBlock && (
                <th scope="col" rowSpan={2}>
                  Block
                </th>
              )}
              {group.hasCad && (
                <th scope="col" rowSpan={2}>
                  CAD
                </th>
              )}
            </tr>
            <tr>
              {group.letters.map((l) => (
                <th key={l} scope="col">
                  {l}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group.rows.map((r) => {
              const s = r.size!;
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
                    ) : (
                      r.partNumber
                    )}
                  </Box>
                  <td>{r.match[sizeOption]}</td>
                  <PortCell code={s.port} port={ports?.[s.port]} />
                  {group.hasCv && <td>{s.cv ?? "–"}</td>}
                  <td>{s.orifice}</td>
                  {group.letters.map((l) => (
                    <td key={l}>{s.dims[l] ?? "–"}</td>
                  ))}
                  {group.hasBlock && <td>{s.block ?? "–"}</td>}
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
