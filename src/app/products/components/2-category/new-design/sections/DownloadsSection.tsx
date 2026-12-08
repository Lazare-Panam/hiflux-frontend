"use client";

import { Box, Typography } from "@mui/material";
import Wide from "../../../shared/Wide";
import DownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import PdfIcon from "@mui/icons-material/PictureAsPdfOutlined";
import { BLUE, LINE, PANEL_BLUE, RADIUS, solidButtonSx, outlineButtonSx } from "@/app/Common/ui";
import type { CategoryDownloads, Download } from "../../../../data/downloads";
import SectionHeader from "../../../shared/SectionHeader";

/**
 * "Catalogues & Downloads": the full e-catalogue as a wide card, then one card
 * per data sheet (PDF icon, title, note, size). Data per category in
 * data/downloads.ts.
 */
export default function DownloadsSection({
  downloads,
  title = "Catalogues & Downloads",
  sub = "HIFLUX catalogues with ratings, dimensions and part numbers. Free PDFs, no sign-up.",
}: {
  downloads: CategoryDownloads;
  title?: string;
  sub?: string;
}) {
  const { featured, items } = downloads;
  return (
    <Box component="section" aria-labelledby="downloads-title" sx={{ bgcolor: PANEL_BLUE, py: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader id="downloads-title" eyebrow="Documents" title={title} sub={sub} />

        {/* Up to two documents: large cards side by side. More: the first
            large, the rest as a grid of small cards. */}
        {items.length < 2 ? (
          <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", md: `repeat(${(featured ? 1 : 0) + items.length}, 1fr)` } }}>
            {featured && <BigCard d={featured} primary />}
            {items.map((d) => <BigCard key={d.href} d={d} />)}
          </Box>
        ) : (
          <>
            {featured && <Box sx={{ mb: 2.5 }}><BigCard d={featured} primary /></Box>}
            <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: `repeat(${Math.min(items.length, 4)}, 1fr)` } }}>
              {items.map((d) => (
                <DownloadCard key={d.href} d={d} />
              ))}
            </Box>
          </>
        )}
      </Wide>
    </Box>
  );
}

function DownloadCard({ d }: { d: Download }) {
  return (
    <Box
      component="a"
      href={d.href}
      target="_blank"
      rel="noopener"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1.5,
        bgcolor: "#fff",
        border: `1px solid ${LINE}`,
        borderRadius: RADIUS,
        color: "text.primary",
        textDecoration: "none",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        "&:hover": { borderColor: BLUE, boxShadow: "0 8px 22px rgba(0,60,120,0.10)" },
        "&:hover .dl": { color: BLUE },
      }}
    >
      <Box sx={{ width: 48, height: 56, flexShrink: 0, borderRadius: RADIUS, bgcolor: "#F4F7FB", display: "grid", placeItems: "center", color: BLUE }}>
        <PdfIcon sx={{ fontSize: 26 }} />
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography sx={{ fontWeight: 700, fontSize: "0.95rem", lineHeight: 1.25 }}>{d.title}</Typography>
        {d.note && <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", lineHeight: 1.35 }}>{d.note}</Typography>}
        <Typography sx={{ mt: 0.25, fontSize: "0.75rem", fontWeight: 700, color: BLUE }}>PDF · {d.size}</Typography>
      </Box>
      <DownloadIcon className="dl" sx={{ fontSize: 20, color: "text.secondary", flexShrink: 0, transition: "color 0.15s ease" }} />
    </Box>
  );
}

function BigCard({ d, primary = false }: { d: Download; primary?: boolean }) {
  return (
    <Box
      component="a"
      href={d.href}
      target="_blank"
      rel="noopener"
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        gap: 2.5,
        height: "100%",
        p: { xs: 2.5, md: 3.5 },
        bgcolor: "#fff",
        borderRadius: RADIUS,
        borderLeft: `4px solid ${primary ? BLUE : "#7FB3DD"}`,
        boxShadow: "0 10px 30px rgba(0,50,110,0.08)",
        color: "text.primary",
        textDecoration: "none",
        "&:hover .btn": { bgcolor: primary ? "#00539B" : BLUE, borderColor: primary ? "#00539B" : BLUE, color: "#fff" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2.5 }}>
        <Box sx={{ width: 64, height: 80, flexShrink: 0, borderRadius: RADIUS, bgcolor: BLUE, color: "#fff", display: "grid", placeItems: "center", boxShadow: "6px 6px 0 rgba(0,114,188,0.18)" }}>
          <PdfIcon sx={{ fontSize: 34 }} />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.15rem", md: "1.35rem" } }}>{d.title}</Typography>
          {d.note && <Typography sx={{ color: "text.secondary", mt: 0.25 }}>{d.note}</Typography>}
          <Typography sx={{ mt: 0.5, fontSize: "0.82rem", fontWeight: 700, color: BLUE, letterSpacing: "0.04em" }}>PDF · {d.size}</Typography>
        </Box>
      </Box>
      <Box className="btn" sx={{ ...(primary ? solidButtonSx : outlineButtonSx), flexShrink: 0 }}>
        <DownloadIcon sx={{ fontSize: 20 }} /> Download
      </Box>
    </Box>
  );
}
