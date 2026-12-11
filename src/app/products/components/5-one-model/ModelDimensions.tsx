"use client";

import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import DownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import type { Dimensions } from "@/app/products/data/seriesDetails";
import type { DimensionGroup } from "../3-series/details/dimensionsLogic";
import type { DimensionRow } from "@/app/products/data/seriesDetails";
import SizeTable from "../3-series/details/SizeTable";
import DimensionsKey from "../3-series/details/DimensionsKey";
import { BRAND } from "./styles";

type Props = {
  dims: Dimensions;
  row: DimensionRow;
  /** The model's drawing and its one size row (absent when HIFLUX publishes no sizes). */
  group?: DimensionGroup;
  /** The series page, where every size is listed. */
  seriesHref: string;
};

const none = () => false;

/**
 * "Dimensions & CAD" on one model's page: HIFLUX's CAD files for it, its
 * dimension drawing, its row of the size table and what the letters mean.
 */
export default function ModelDimensions({ dims, row, group, seriesHref }: Props) {
  const files = [row.cad?.step && { href: row.cad.step, label: "3D Model (STEP)" }, row.cad?.pdf && { href: row.cad.pdf, label: "2D Drawing (PDF)" }].filter(Boolean) as { href: string; label: string }[];
  if (!group && files.length === 0) return null;

  return (
    <Box component="section" sx={{ mt: { xs: 6, md: 8 } }}>
      <Typography sx={{ fontSize: "0.72rem", fontWeight: 900, letterSpacing: "0.15em", textTransform: "uppercase", color: BRAND }}>Sizes</Typography>
      <Typography component="h2" sx={{ fontWeight: 800, fontSize: { xs: "1.35rem", md: "1.6rem" }, mt: 0.5 }}>
        {files.length > 0 ? "Dimensions & CAD" : "Dimensions"}
      </Typography>
      <Typography sx={{ color: "text.secondary", fontSize: "0.92rem", mt: 0.75 }}>
        HIFLUX&apos;s drawing and sizes for <span className="no-caps">{row.partNumber}</span>.{" "}
        <Box component={Link} href={`${seriesHref}#configure`} sx={{ color: BRAND, fontWeight: 700 }}>
          Compare every size on the series page
        </Box>
        .
      </Typography>

      {files.length > 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 2.5 }}>
          {files.map((f) => (
            <Button key={f.label} component="a" href={f.href} download variant="outlined" startIcon={<DownloadIcon />} sx={{ fontWeight: 700, borderRadius: "4px" }}>
              {f.label}
            </Button>
          ))}
        </Box>
      )}

      {group && (
        <Box sx={{ display: "grid", gap: 2.5, mt: 3 }}>
          <Box component="img" src={group.drawing.src} alt={group.drawing.alt} loading="lazy" sx={{ display: "block", mx: "auto", width: "100%", maxWidth: 560, height: "auto", maxHeight: 300, objectFit: "contain" }} />
          {/* The CAD files are the buttons above, so no CAD column here. */}
          <SizeTable group={{ ...group, hasCad: false }} sizeOption={dims.sizeOption} isPicked={none} canPick={none} ports={dims.ports} orificeLabel={dims.orificeLabel} portLabel={dims.portLabel} outletLabel={dims.outletLabel} />
          <DimensionsKey dims={dims} only={group} />
        </Box>
      )}
    </Box>
  );
}
