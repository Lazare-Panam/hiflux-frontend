"use client";

/** Left, blue side of the contact card: intro, email / phone / office / response time. */
import { Box, Typography } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import { COMPANY } from "@/app/Common/company";
import { EMAIL } from "./enquiry";

export default function ContactPanel() {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        color: "#fff",
        p: { xs: 3.5, md: 4.5 },
        background: "linear-gradient(160deg, #0072BC 0%, #00539B 55%, #002d54 100%)",
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      {/* soft decorative rings */}
      <Box aria-hidden sx={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", border: "40px solid rgba(255,255,255,0.06)", right: -110, bottom: -110 }} />
      <Box aria-hidden sx={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.06)", right: 40, top: -50 }} />

      <Box sx={{ position: "relative" }}>
        <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em", color: "rgba(255,255,255,0.7)", textTransform: "uppercase !important" }}>
          Talk to our team
        </Typography>
        <Typography sx={{ fontSize: "1.35rem", fontWeight: 800, lineHeight: 1.3, mt: 1 }}>
          Engineers who know high pressure
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.8)", fontSize: "0.95rem", lineHeight: 1.65, mt: 1.25 }}>
          We&apos;ll come back with part numbers, documentation and a price, usually within one working day.
        </Typography>
      </Box>

      <Box sx={{ position: "relative", display: "flex", flexDirection: "column", gap: 2 }}>
        {[
          { icon: <EmailOutlinedIcon fontSize="small" />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
          { icon: <PhoneOutlinedIcon fontSize="small" />, label: "Phone", value: "+44 7369 243459", href: "tel:+447369243459" },
          { icon: <PlaceOutlinedIcon fontSize="small" />, label: "Office", value: `${COMPANY.office.street}, ${COMPANY.office.locality} ${COMPANY.office.postcode}` },
          { icon: <ScheduleOutlinedIcon fontSize="small" />, label: "Response", value: "Within one working day" },
        ].map((c) => (
          <Box key={c.label} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box sx={{ width: 38, height: 38, flexShrink: 0, borderRadius: "10px", bgcolor: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {c.icon}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.65)", fontWeight: 600 }}>{c.label}</Typography>
              {c.href ? (
                <Box component="a" href={c.href} sx={{ color: "#fff", fontWeight: 600, fontSize: "0.95rem", textDecoration: "none", wordBreak: "break-word", "&:hover": { textDecoration: "underline" } }}>
                  {c.value}
                </Box>
              ) : (
                <Typography sx={{ fontWeight: 600, fontSize: "0.95rem" }}>{c.value}</Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ position: "relative", mt: "auto", pt: 3, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
        <Typography sx={{ fontSize: "0.88rem", lineHeight: 1.6, color: "rgba(255,255,255,0.8)" }}>
          Authorised UK &amp; EU distributor for HIFLUX Co., Ltd. Genuine product, manufacturer documentation and
          UK-based support.
        </Typography>
      </Box>
    </Box>
  );
}
