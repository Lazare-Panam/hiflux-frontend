import { Box } from "@mui/material";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import type { SeriesCategory } from "@/api/useSeriesCatalog";
import { docLinkSx } from "./styles";

/** Datasheet, CAD and certificate links (only the ones this series has). */
export default function DocLinks({ category }: { category: SeriesCategory }) {
  if (!(category.datasheetUrl || category.cadUrl || (category.certificates?.length ?? 0) > 0)) return null;
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5, mt: 2.5 }}>
      {category.datasheetUrl && (
        <Box component="a" href={category.datasheetUrl} target="_blank" rel="noopener" sx={docLinkSx}>
          <PictureAsPdfOutlinedIcon sx={{ fontSize: 18 }} /> Datasheet
        </Box>
      )}
      {category.cadUrl && (
        <Box component="a" href={category.cadUrl} target="_blank" rel="noopener" sx={docLinkSx}>
          <ViewInArOutlinedIcon sx={{ fontSize: 18 }} /> CAD files
        </Box>
      )}
      {(category.certificates ?? []).map((cert) => (
        <Box key={cert.label} component="a" href={cert.url} target="_blank" rel="noopener" sx={docLinkSx}>
          <VerifiedOutlinedIcon sx={{ fontSize: 18 }} /> {cert.label}
        </Box>
      ))}
    </Box>
  );
}
