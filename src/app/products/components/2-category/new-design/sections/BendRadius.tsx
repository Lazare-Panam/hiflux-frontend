import { Box, Typography } from "@mui/material";
import { BLUE, LINE } from "@/app/Common/ui";
import type { BendRow } from "../../../../data/technical";
import SectionHeader from "../../../shared/SectionHeader";
import Wide from "../../../shared/Wide";

const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" } as const;
const TINT: Record<string, string> = { "20,000": "#3F8FCB", "30,000": BLUE, "60,000": "#00539B" };

/** A bent tube with its bend radius marked, for the side panel. */
function BendDiagram() {
  return (
    <Box component="svg" viewBox="0 0 220 200" aria-hidden sx={{ width: "100%", maxWidth: 320, height: "auto", display: "block", mx: "auto" }}>
      {/* centre of the bend and the radius */}
      <circle cx="40" cy="170" r="4" fill={BLUE} />
      <line x1="40" y1="170" x2="133" y2="77" stroke={BLUE} strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="72" y="112" fill={BLUE} fontSize="20" fontWeight="800" fontFamily="inherit">R</text>
      {/* the tube: straight, quarter bend, straight */}
      <path d="M 10 40 L 40 40 A 130 130 0 0 1 170 170 L 170 196" fill="none" stroke="#B9C7D6" strokeWidth="20" strokeLinecap="round" />
      <path d="M 10 40 L 40 40 A 130 130 0 0 1 170 170 L 170 196" fill="none" stroke="#E9EFF5" strokeWidth="12" strokeLinecap="round" />
      <path d="M 10 40 L 40 40 A 130 130 0 0 1 170 170 L 170 196" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
    </Box>
  );
}

/**
 * Minimum bend radius per tube size and rating (data/technical.ts): a diagram
 * and the rule on the left, the table on the right with a bar per radius.
 */
export default function BendRadius({ rows, bg = "#fff" }: { rows: BendRow[]; bg?: string }) {
  const max = Math.max(...rows.map((r) => r.mm));
  return (
    <Box component="section" sx={{ bgcolor: bg, py: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader eyebrow="Bending" title="Minimum Bend Radius" sub="Bend tube to at least this radius, measured to the centre line of the tube." />
        <Box sx={{ display: "grid", gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 2fr)" }, alignItems: "stretch" }}>
          {/* Diagram and rule */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, p: { xs: 2.5, md: 3.5 }, borderRadius: "8px", border: `1px solid ${LINE}`, background: "radial-gradient(120% 90% at 50% 10%, #FFFFFF 0%, #EEF4FA 60%, #E3ECF5 100%)" }}>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <BendDiagram />
            </Box>
            <Box sx={{ mt: { md: "auto" } }}>
              <Typography sx={{ fontWeight: 800, fontSize: "1.05rem" }}>Don&apos;t Force The Bend</Typography>
              <Typography sx={{ mt: 0.75, fontSize: "0.9rem", color: "text.secondary", lineHeight: 1.65 }}>
                Bending tighter than these figures work-hardens the tube where the stress is highest. Where the route will not allow the radius, use a
                fitting rather than forcing the bend.
              </Typography>
            </Box>
          </Box>

          {/* Table */}
          <Box sx={{ borderRadius: "8px", border: `1px solid ${LINE}`, overflow: "hidden", bgcolor: "#fff", boxShadow: "0 8px 24px rgba(0,40,90,0.06)" }}>
            <Box
              component="table"
              sx={{
                width: "100%",
                borderCollapse: "collapse",
                "& th, & td": { px: { xs: 1.5, md: 2.5 }, py: { xs: 1.1, md: 1.25 }, textAlign: "left", verticalAlign: "middle" },
                "& th": { bgcolor: "#F7FAFC", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", color: "text.secondary", borderBottom: `1px solid ${LINE}` },
                "& tbody tr + tr td": { borderTop: `1px solid ${LINE}` },
                "& tbody tr:hover td": { bgcolor: "#FAFCFE" },
              }}
            >
              <thead>
                <tr>
                  <th>Tube Size</th>
                  <th>Rating</th>
                  <th>Minimum Radius</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.tube + r.psi + r.odId}>
                    <td>
                      <Box sx={{ fontWeight: 800, fontSize: "1rem" }}>{r.tube}</Box>
                      <Box className="no-caps" sx={{ fontSize: "0.74rem", color: "text.secondary", whiteSpace: "nowrap" }}>
                        OD × ID {r.odId}
                      </Box>
                    </td>
                    <td>
                      <Box sx={{ display: "inline-block", px: 1, py: 0.3, borderRadius: "999px", border: `1px solid ${LINE}`, bgcolor: "#fff", fontSize: "0.76rem", fontWeight: 800, color: TINT[r.psi] ?? BLUE, whiteSpace: "nowrap" }}>
                        {r.psi} Psi
                      </Box>
                    </td>
                    <td>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box sx={{ minWidth: { xs: 64, md: 120 } }}>
                          <Box component="span" sx={{ ...mono, fontWeight: 800, color: BLUE, fontSize: "0.92rem" }}>
                            {r.radius}
                          </Box>
                          <Box component="span" className="no-caps" sx={{ fontSize: "0.78rem", color: "text.secondary", display: { xs: "block", md: "inline" }, ml: { xs: 0, md: 0.75 } }}>
                            {r.mm} mm
                          </Box>
                        </Box>
                        <Box aria-hidden sx={{ display: { xs: "none", sm: "block" }, flex: 1, height: 6, borderRadius: 3, bgcolor: "rgba(0,83,155,0.10)", overflow: "hidden" }}>
                          <Box sx={{ width: `${Math.round((r.mm / max) * 100)}%`, height: "100%", borderRadius: 3, bgcolor: TINT[r.psi] ?? BLUE }} />
                        </Box>
                      </Box>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Box>
          </Box>
        </Box>
      </Wide>
    </Box>
  );
}
