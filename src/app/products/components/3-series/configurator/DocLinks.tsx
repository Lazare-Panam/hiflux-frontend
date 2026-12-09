import { Box, Typography } from "@mui/material";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import type { SeriesCategory } from "@/api/useSeriesCatalog";
import { BRAND, CARD_RADIUS, CONTROL_RADIUS, LINE, docLinkSx } from "./styles";

/**
 * Under the result box: the datasheet as a clear download card (a plain link
 * was easy to miss), then CAD and certificate links. Only what the series has.
 */
export default function DocLinks({ category }: { category: SeriesCategory }) {
  const certificates = category.certificates ?? [];
  if (!(category.datasheetUrl || category.cadUrl || certificates.length > 0)) return null;
  return (
    <Box sx={{ mt: 2.5, display: "grid", gap: 2 }}>
      {category.datasheetUrl && (
        <Box
          component="a"
          href={category.datasheetUrl}
          target="_blank"
          rel="noopener"
          sx={{ display: "flex", alignItems: "center", gap: 2, p: 2, borderRadius: CARD_RADIUS, border: `1px solid ${LINE}`, bgcolor: "#fff", color: "text.primary", textDecoration: "none", transition: "border-color 0.15s ease, box-shadow 0.15s ease", "&:hover": { borderColor: BRAND, boxShadow: "0 6px 20px rgba(0,114,188,0.12)" } }}
        >
          <Box sx={{ flexShrink: 0, width: 48, height: 48, borderRadius: "6px", bgcolor: "rgba(0,114,188,0.08)", color: BRAND, display: "grid", placeItems: "center" }}>
            <PictureAsPdfOutlinedIcon />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontWeight: 800, fontSize: "0.98rem" }}>Datasheet (PDF)</Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "0.84rem", lineHeight: 1.5 }}>Full specifications, dimensions and port details from HIFLUX.</Typography>
          </Box>
          <Box sx={{ flexShrink: 0, display: { xs: "none", sm: "inline-flex" }, alignItems: "center", gap: 0.5, px: 1.75, py: 0.9, borderRadius: CONTROL_RADIUS, bgcolor: BRAND, color: "#fff", fontWeight: 700, fontSize: "0.84rem" }}>
            <FileDownloadOutlinedIcon sx={{ fontSize: 18 }} /> Download
          </Box>
        </Box>
      )}
      {(category.cadUrl || certificates.length > 0) && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2.5 }}>
          {category.cadUrl && (
            <Box component="a" href={category.cadUrl} target="_blank" rel="noopener" sx={docLinkSx}>
              <ViewInArOutlinedIcon sx={{ fontSize: 18 }} /> CAD files
            </Box>
          )}
          {certificates.map((cert) => (
            <Box key={cert.label} component="a" href={cert.url} target="_blank" rel="noopener" sx={docLinkSx}>
              <VerifiedOutlinedIcon sx={{ fontSize: 18 }} /> {cert.label}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
