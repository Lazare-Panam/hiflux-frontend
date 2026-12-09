import { Box, Typography } from "@mui/material";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import { BRAND, CARD_RADIUS, LINE, TINT } from "./styles";

const TILES = [
  { icon: VerifiedOutlinedIcon, t: "Genuine Hiflux", d: "Supplied direct from Hiflux UK" },
  { icon: PictureAsPdfOutlinedIcon, t: "Documented", d: "Certificates available on request" },
  { icon: MailOutlinedIcon, t: "UK support", d: "Help choosing a spec" },
];

/** The three trust points under the configurator. */
export default function TrustTiles() {
  return (
    // Phones: one card, a row per point (icon left); wider screens: three small tiles
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: { xs: 0, sm: 1.5 }, mt: 2, border: { xs: `1px solid ${LINE}`, sm: 0 }, borderRadius: CARD_RADIUS, overflow: "hidden", bgcolor: { xs: "#fff", sm: "transparent" } }}>
      {TILES.map(({ icon: Icon, t, d }, i) => (
        <Box
          key={t}
          sx={{
            display: { xs: "flex", sm: "block" },
            alignItems: "center",
            gap: 1.5,
            p: { xs: 1.5, sm: 1.75 },
            textAlign: { xs: "left", sm: "center" },
            bgcolor: "#fff",
            borderRadius: { xs: 0, sm: CARD_RADIUS },
            border: { xs: 0, sm: `1px solid ${LINE}` },
            borderTop: { xs: i ? `1px solid ${LINE}` : 0, sm: `1px solid ${LINE}` },
            boxShadow: { xs: "none", sm: "0 1px 2px rgba(0,40,90,0.04)" },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, width: { xs: 36, sm: "auto" }, height: { xs: 36, sm: "auto" }, borderRadius: "50%", bgcolor: { xs: TINT, sm: "transparent" }, mb: { sm: 0.5 } }}>
            <Icon sx={{ color: BRAND, fontSize: { xs: 20, sm: 22 } }} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: "0.82rem", fontWeight: 800 }}>{t}</Typography>
            <Typography sx={{ fontSize: "0.72rem", color: "text.secondary", lineHeight: 1.35 }}>{d}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
