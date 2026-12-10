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
};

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
export default function SizeTable({ group, sizeOption, isPicked, canPick, onPickModel, ports }: Props) {
  return (
    <>
      {group.rows.some(canPick) && (
        <Typography sx={{ fontSize: "0.82rem", color: "text.secondary", mb: -1 }}>Click A Part Number To Configure That Model.</Typography>
      )}
      <Box sx={{ overflowX: "auto", border: `1px solid ${LINE}`, borderRadius: CARD_RADIUS }}>
        <Box component="table" sx={{ borderCollapse: "collapse", width: "100%", fontSize: "0.82rem", whiteSpace: "nowrap", "& th, & td": { px: 1.1, py: 1, textAlign: "center", borderBottom: `1px solid ${LINE}` }, "& th": { bgcolor: TINT, fontWeight: 700, color: BRAND, fontSize: "0.76rem" } }}>
          <thead>
            <tr>
              {["Part No.", sizeOption, ports ? "Port / Thread" : "Port", ...(group.hasCv ? ["Cv"] : []), "Orifice"].map((c) => (
                <th key={c} scope="col" rowSpan={2}>
                  {c}
                </th>
              ))}
              <Box component="th" scope="colgroup" colSpan={group.letters.length} className="no-caps" sx={{ color: `${BRAND} !important`, borderLeft: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` }}>
                Dimensions (mm)
              </Box>
              {group.hasBlock && (
                <th scope="col" rowSpan={2}>
                  Block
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
                  <Box component="td" className="no-caps" sx={{ fontFamily: MONO, fontWeight: 700, color: BRAND, textAlign: "left !important" }}>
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
                </Box>
              );
            })}
          </tbody>
        </Box>
      </Box>
    </>
  );
}
