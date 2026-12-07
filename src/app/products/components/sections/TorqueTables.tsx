import { Box, Typography } from "@mui/material";
import { BLUE, LINE, RADIUS } from "@/app/Landing/ui";
import { nm, type TorqueRow } from "../../data/technical";
import SectionHeader from "./SectionHeader";
import Wide from "./Wide";

/**
 * Installation data as tables side by side (e.g. tube tightening torque and
 * valve assembly torque), with torque in kgf·cm as printed and N·m.
 */
export default function TorqueTables({
  tables,
  note,
  sourceHref,
}: {
  tables: { title: string; hexLabel: string; rows: TorqueRow[] }[];
  note?: string;
  sourceHref?: string;
}) {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader eyebrow="Installation" title="Recommended Torque" sub="Tightening values from the HIFLUX catalogue, for installing and servicing valves." />
        <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", lg: `repeat(${tables.length}, 1fr)` } }}>
          {tables.map((t) => (
            <Box key={t.title} sx={{ border: `1px solid ${LINE}`, borderRadius: RADIUS, overflow: "auto" }}>
              <Typography component="h3" sx={{ px: 2, py: 1.5, fontWeight: 800, fontSize: "1.05rem", borderBottom: `1px solid ${LINE}`, bgcolor: "#FAFCFE" }}>
                {t.title}
              </Typography>
              <Box
                component="table"
                sx={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "0.88rem",
                  "& th, & td": { px: 2, py: 0.9, textAlign: "left", borderBottom: `1px solid ${LINE}`, whiteSpace: "nowrap" },
                  "& th": { fontSize: "0.72rem", letterSpacing: "0.06em", color: "text.secondary", fontWeight: 700 },
                  "& td.num, & th.num": { textAlign: "right" },
                  "& tbody tr:nth-of-type(even)": { bgcolor: "#FAFCFE" },
                  "& tbody tr:last-of-type td": { borderBottom: 0 },
                }}
              >
                <thead>
                  <tr>
                    <th>Rating</th>
                    <th>Tube</th>
                    <th className="num">{t.hexLabel}</th>
                    <th className="num no-caps">kgf·cm</th>
                    <th className="num no-caps">N·m</th>
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((r, i) => (
                    <tr key={i}>
                      <td>{r.series}</td>
                      <td>{r.tube}</td>
                      <td className="num no-caps">{r.hex} mm</td>
                      <Box component="td" className="num" sx={{ fontWeight: 700 }}>{r.kgfcm?.toLocaleString("en-GB") ?? "–"}</Box>
                      <Box component="td" className="num" sx={{ fontWeight: 700, color: BLUE }}>{r.kgfcm ? nm(r.kgfcm) : "–"}</Box>
                    </tr>
                  ))}
                </tbody>
              </Box>
            </Box>
          ))}
        </Box>
        {(note || sourceHref) && (
          <Typography sx={{ mt: 2, fontSize: "0.85rem", color: "text.secondary" }}>
            {note}{" "}
            {sourceHref && (
              <a href={sourceHref} target="_blank" rel="noopener" style={{ color: BLUE, fontWeight: 700 }}>
                Source: HIFLUX Catalogue (PDF)
              </a>
            )}
          </Typography>
        )}
      </Wide>
    </Box>
  );
}
