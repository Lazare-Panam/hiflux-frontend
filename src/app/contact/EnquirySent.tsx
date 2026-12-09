"use client";

/** Shown in place of the form once the enquiry has been sent. */
import { Box, Typography, Button } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import { RADIUS } from "@/app/Common/ui";

/** onReset: "Send another enquiry" brings the empty form back. */
export default function EnquirySent({ onReset }: { onReset: () => void }) {
  return (
    <Box sx={{ textAlign: "center", py: { xs: 4, md: 6 }, px: 2 }}>
      <Box sx={{ width: 72, height: 72, mx: "auto", mb: 2.5, borderRadius: "50%", bgcolor: "rgba(46,125,50,0.1)", color: "#2e7d32", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <CheckCircleOutlineIcon sx={{ fontSize: 40 }} />
      </Box>
      <Typography sx={{ fontSize: "1.3rem", fontWeight: 800, color: "text.primary" }}>Enquiry sent. Thank you!</Typography>
      <Typography sx={{ color: "text.secondary", mt: 1, maxWidth: 420, mx: "auto", lineHeight: 1.65 }}>
        We&apos;ve emailed you a copy. Our team will come back to you shortly, usually within one working day.
      </Typography>
      <Button variant="outlined" onClick={onReset} sx={{ mt: 3, borderRadius: RADIUS, px: 3, py: 1, fontWeight: 700 }}>
        Send another enquiry
      </Button>
    </Box>
  );
}
