import { Box, Typography } from "@mui/material";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import { BRAND, CARD_RADIUS, LINE } from "./styles";

const TILES = [
  { icon: VerifiedOutlinedIcon, t: "Genuine Hiflux", d: "Supplied direct from Hiflux UK" },
  { icon: PictureAsPdfOutlinedIcon, t: "Documented", d: "Certificates available on request" },
  { icon: MailOutlinedIcon, t: "UK support", d: "Help choosing a spec" },
];

/** The three small boxes under the photo. */
export default function TrustTiles() {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1.5, mt: 2 }}>
      {TILES.map(({ icon: Icon, t, d }) => (
        <Box key={t} sx={{ p: 1.75, borderRadius: CARD_RADIUS, bgcolor: "#fff", border: `1px solid ${LINE}`, textAlign: "center" }}>
          <Icon sx={{ color: BRAND, fontSize: 22, mb: 0.5 }} />
          <Typography sx={{ fontSize: "0.82rem", fontWeight: 800 }}>{t}</Typography>
          <Typography sx={{ fontSize: "0.72rem", color: "text.secondary", lineHeight: 1.35 }}>{d}</Typography>
        </Box>
      ))}
    </Box>
  );
}
