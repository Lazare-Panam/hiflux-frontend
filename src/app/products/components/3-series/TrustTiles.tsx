import { Box, Typography } from "@mui/material";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

const TILES = [
  { Icon: VerifiedOutlinedIcon, title: "Genuine HIFLUX", text: "Authorised UK & EU distributor" },
  { Icon: DescriptionOutlinedIcon, title: "Documented", text: "Material certificates on request" },
  { Icon: SupportAgentOutlinedIcon, title: "UK Support", text: "Help choosing a spec" },
];

/** The three small grey boxes under the photo. */
export default function TrustTiles() {
  return (
    <Box sx={{ order: 4, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1.5 }}>
      {TILES.map(({ Icon, title, text }) => (
        <Box key={title} sx={{ bgcolor: "#f3f6fa", borderRadius: "14px", p: { xs: 1.5, md: 2 }, textAlign: "center" }}>
          <Icon sx={{ color: "primary.main", fontSize: 24 }} />
          <Typography sx={{ mt: 0.5, fontWeight: 800, fontSize: { xs: "0.8rem", md: "0.9rem" }, color: "text.primary", textTransform: "none" }}>{title}</Typography>
          <Typography sx={{ fontSize: { xs: "0.72rem", md: "0.8rem" }, color: "text.secondary", lineHeight: 1.4, textTransform: "none" }}>{text}</Typography>
        </Box>
      ))}
    </Box>
  );
}
