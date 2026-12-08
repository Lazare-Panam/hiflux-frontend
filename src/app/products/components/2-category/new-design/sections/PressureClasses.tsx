import { Box, Typography } from "@mui/material";
import { BLUE, GREY_BG, LINE } from "@/app/Common/ui";
import type { PressureClass } from "../../../../data/technical";
import SectionHeader from "../../../shared/SectionHeader";
import Wide from "../../../shared/Wide";
import SwipeRail from "../../../shared/SwipeRail";

const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" } as const;
/** Header tint and accent per class, lightest (low) to deepest (ultra high). */
const TINTS = [
  { bg: "#F3F8FD", accent: "#7FB3DD" },
  { bg: "#EAF3FB", accent: "#3F8FCB" },
  { bg: "#E1EEF9", accent: BLUE },
  { bg: "#D8E9F7", accent: "#00539B" },
];
const TOP_PSI = 150000;
const maxPsi = (rating: string) => Math.max(...(rating.match(/[\d,]+/g) ?? ["0"]).map((n) => Number(n.replace(/,/g, ""))));

/**
 * Pressure classes and their connection type: one card per class with the
 * rating (and a bar against the 150,000 psi top of the range), cone angle,
 * parts of the joint, a line on how it works and the port codes with tube size
 * and thread. Rows line up across the cards (CSS subgrid). Data in data/technical.ts.
 */
const COUNT: Record<number, string> = { 2: "Two", 3: "Three", 4: "Four" };

export default function PressureClasses({ classes, sub, bg = GREY_BG }: { classes: PressureClass[]; sub?: React.ReactNode; bg?: string }) {
  return (
    <Box component="section" sx={{ bgcolor: bg, py: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader eyebrow="Connections" title={`${COUNT[classes.length] ?? classes.length} Pressure Classes, ${COUNT[classes.length] ?? classes.length} Connections`} sub={sub} />
        <SwipeRail sx={{ display: "grid", columnGap: 2, rowGap: { xs: 2, lg: 0 }, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: `repeat(${classes.length}, 1fr)` } }}>
          {classes.map((c, i) => {
            const t = TINTS[i] ?? TINTS[TINTS.length - 1];
            const pct = Math.max(6, Math.round((maxPsi(c.rating) / TOP_PSI) * 100));
            return (
              <Box
                key={c.name}
                sx={{
                  display: "grid",
                  gridTemplateRows: "subgrid",
                  gridRow: "span 3",
                  rowGap: 0,
                  bgcolor: "#fff",
                  borderRadius: "6px",
                  border: `1px solid ${LINE}`,
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(0,40,90,0.06)",
                  transition: "box-shadow 0.2s ease, transform 0.2s ease",
                  "&:hover": { boxShadow: "0 16px 36px rgba(0,40,90,0.12)", transform: "translateY(-2px)" },
                }}
              >
                {/* Header: class, rating, bar against the top of the range */}
                <Box sx={{ px: 2.5, pt: 2.5, pb: 2.25, bgcolor: t.bg, borderTop: `4px solid ${t.accent}` }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                    <Typography sx={{ fontSize: "0.74rem", fontWeight: 800, letterSpacing: "0.12em", color: "text.secondary" }}>{c.name}</Typography>
                    <Box sx={{ px: 1, py: 0.25, borderRadius: "999px", bgcolor: "#fff", border: `1px solid ${LINE}`, fontSize: "0.74rem", fontWeight: 800, color: t.accent }}>{c.cone} Cone</Box>
                  </Box>
                  <Typography sx={{ mt: 1, fontWeight: 800, fontSize: { xs: "1.45rem", md: "1.6rem" }, color: "#0B2540", lineHeight: 1.1 }}>{c.rating}</Typography>
                  <Box aria-hidden sx={{ mt: 1.5, height: 6, borderRadius: 3, bgcolor: "rgba(0,83,155,0.10)", overflow: "hidden" }}>
                    <Box sx={{ width: `${pct}%`, height: "100%", borderRadius: 3, bgcolor: t.accent }} />
                  </Box>
                </Box>

                {/* Joint parts and how it works */}
                <Box sx={{ px: 2.5, py: 2 }}>
                  <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.1em", color: "text.secondary" }}>Joint</Typography>
                  <Typography sx={{ mt: 0.4, fontWeight: 700, fontSize: "0.95rem", color: BLUE }}>{c.parts}</Typography>
                  <Typography sx={{ mt: 1, fontSize: "0.88rem", color: "text.secondary", lineHeight: 1.6 }}>{c.text}</Typography>
                </Box>

                {/* Ports */}
                <Box sx={{ alignSelf: "start", px: 1.5, pb: 1.5 }}>
                  <Box
                    component="table"
                    sx={{
                      width: "100%",
                      borderCollapse: "separate",
                      borderSpacing: 0,
                      fontSize: "0.82rem",
                      border: `1px solid ${LINE}`,
                      borderRadius: "4px",
                      overflow: "hidden",
                      "& th, & td": { px: 1.25, py: 0.8, textAlign: "left" },
                      "& th": { fontWeight: 700, color: "text.secondary", bgcolor: "#F7FAFC", fontSize: "0.7rem", letterSpacing: "0.06em", borderBottom: `1px solid ${LINE}` },
                      "& tbody tr:nth-of-type(even) td": { bgcolor: "#FAFCFE" },
                    }}
                  >
                    <thead>
                      <tr>
                        <th>Port</th>
                        <th>Tube</th>
                        <th>Thread</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.ports.map((p) => (
                        <tr key={p.code + p.tube}>
                          <td>
                            <Box component="span" sx={{ ...mono, fontWeight: 700, color: BLUE }}>{p.code}</Box>
                          </td>
                          <td>{p.tube}</td>
                          <td>{p.thread}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </SwipeRail>
      </Wide>
    </Box>
  );
}
