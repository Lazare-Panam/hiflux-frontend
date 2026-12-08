import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { BLUE_DARK, LINE, RADIUS } from "@/app/Common/ui";
import type { Cutaway } from "./cutawayLayout";

/** "The Real Part": a photo card in the drawing's top-left corner (hidden on phones). */
export default function RealPartCard({ cur, photo }: { cur: Cutaway; photo: string }) {
  return (
    <Box sx={{ display: { xs: "none", sm: "block" }, position: "absolute", left: { xs: 10, md: 16 }, top: { xs: 10, md: 16 }, zIndex: 4, width: { xs: 104, md: 190 }, bgcolor: "#fff", borderRadius: RADIUS, boxShadow: "0 10px 24px rgba(15,40,70,0.16)", overflow: "hidden", animation: "dwgIn 0.35s ease" }}>
      <Box sx={{ position: "relative", aspectRatio: "1 / 1" }}>
        <Image src={photo} alt={`HIFLUX ${cur.title.toLowerCase()}`} fill quality={90} sizes="(max-width: 900px) 104px, 190px" style={{ objectFit: "contain", padding: 6 }} />
      </Box>
      <Typography sx={{ borderTop: `1px solid ${LINE}`, textAlign: "center", fontSize: { xs: "0.68rem", md: "0.78rem" }, fontWeight: 700, color: BLUE_DARK, py: 0.6 }}>The Real Part</Typography>
    </Box>
  );
}
