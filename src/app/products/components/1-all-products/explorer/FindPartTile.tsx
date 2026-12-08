import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ManageSearchOutlinedIcon from "@mui/icons-material/ManageSearchOutlined";
import { BLUE, RADIUS, solidButtonSx, whiteButtonSx } from "@/app/Common/ui";

/** Blue tile that fills the last row: "Can't find your part?" with two buttons. */
export default function FindPartTile() {
  return (
    <Box sx={{ gridColumn: { sm: "span 2" }, bgcolor: BLUE, color: "#fff", borderRadius: RADIUS, p: { xs: 3, md: 4 }, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1.5 }}>
      <ManageSearchOutlinedIcon sx={{ fontSize: 40, opacity: 0.9 }} />
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.4rem", md: "1.7rem" }, lineHeight: 1.15, color: "inherit" }}>
        Can&apos;t find your part?
      </Typography>
      <Typography sx={{ color: "rgba(255,255,255,0.9)", fontSize: "1rem", lineHeight: 1.55 }}>
        Search every model by part number, or send us the pressure, tube size and connection and we&apos;ll match the HIFLUX part.
      </Typography>
      <Box sx={{ display: "flex", gap: 1.25, flexWrap: "wrap", mt: 0.5 }}>
        <Link href="/product-index" style={{ textDecoration: "none" }}>
          <Box component="span" sx={whiteButtonSx}>
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
            Product index
          </Box>
        </Link>
        <Link href="/contact" style={{ textDecoration: "none" }}>
          <Box component="span" sx={{ ...solidButtonSx, bgcolor: "transparent", borderColor: "rgba(255,255,255,0.8)", "&:hover": { bgcolor: "rgba(255,255,255,0.12)", borderColor: "#fff" } }}>
            Ask our team
          </Box>
        </Link>
      </Box>
    </Box>
  );
}
