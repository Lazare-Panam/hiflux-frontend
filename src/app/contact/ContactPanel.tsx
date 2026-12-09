/**
 * Right side of the enquiry section on /contact: how to reach us (email,
 * phone, office, response time) and what to include in an enquiry. Light
 * blue panel with square corners, like the other redesigned pages.
 */
import { Box, Typography } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { BLUE, LINE, PANEL_BLUE, RADIUS } from "@/app/Common/ui";
import { FRAME_SX } from "./frame";
import { EYEBROW } from "@/app/products/components/shared/PageHero";
import { COMPANY } from "@/app/Common/company";
import { EMAIL } from "./enquiry";

// What a useful enquiry covers, so the team can quote without a back-and-forth.
const ENQUIRY_CHECKLIST = [
  "Product type and part number, if known (e.g. needle valve, NV60VS06-T)",
  "Working pressure (psi or bar) and temperature",
  "Tube size and connection (e.g. 9/16\" cone and thread, 1/4\" NPT)",
  "Media and application (e.g. hydrogen gas, hydraulic oil, process water)",
  "Quantity and delivery location",
  "Documentation you need (e.g. material certificates)",
];

const CONTACTS = [
  { icon: <EmailOutlinedIcon fontSize="small" />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: <PhoneOutlinedIcon fontSize="small" />, label: "Phone", value: "+44 7369 243459", href: "tel:+447369243459" },
  { icon: <PlaceOutlinedIcon fontSize="small" />, label: "Office", value: `${COMPANY.office.street}, ${COMPANY.office.locality} ${COMPANY.office.postcode}` },
  { icon: <ScheduleOutlinedIcon fontSize="small" />, label: "Response", value: "Within one working day" },
];

export default function ContactPanel() {
  return (
    <Box component="aside" sx={{ display: "flex", flexDirection: "column", gap: { xs: 3, md: 3 } }}>
      <Box sx={{ ...FRAME_SX, bgcolor: PANEL_BLUE }}>
        <Typography sx={{ ...EYEBROW, color: BLUE, mb: 1 }}>Talk To Our Team</Typography>
        <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.3rem", lineHeight: 1.25, color: "text.primary", mb: 2.5 }}>
          Engineers who know high pressure
        </Typography>
        <Box sx={{ display: "grid", gap: 2 }}>
          {CONTACTS.map((c) => (
            <Box key={c.label} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: RADIUS, bgcolor: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {c.icon}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", fontWeight: 600 }}>{c.label}</Typography>
                {c.href ? (
                  <Box component="a" href={c.href} sx={{ color: "text.primary", fontWeight: 600, fontSize: "0.98rem", textDecoration: "none", wordBreak: "break-word", "&:hover": { color: BLUE } }}>
                    {c.value}
                  </Box>
                ) : (
                  <Typography sx={{ fontWeight: 600, fontSize: "0.98rem", color: "text.primary" }}>{c.value}</Typography>
                )}
              </Box>
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 3, pt: 2.5, borderTop: `1px solid ${LINE}`, fontSize: "0.88rem", lineHeight: 1.6, color: "text.secondary" }}>
          Authorised UK &amp; EU distributor for HIFLUX Co., Ltd. Genuine product, manufacturer documentation and
          UK-based support.
        </Typography>
      </Box>

      <Box sx={{ ...FRAME_SX, flex: 1 }}>
        <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.1rem", color: "text.primary", mb: 0.5 }}>
          What to include
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: "0.9rem", mb: 2 }}>
          The more of these you can share, the faster we can quote.
        </Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.25 }}>
          {ENQUIRY_CHECKLIST.map((item) => (
            <Box component="li" key={item} sx={{ display: "flex", gap: 1.25, alignItems: "flex-start", fontSize: "0.92rem", lineHeight: 1.5, color: "text.primary" }}>
              <Box sx={{ width: 22, height: 22, mt: "1px", flexShrink: 0, borderRadius: "50%", bgcolor: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckIcon sx={{ fontSize: 15 }} />
              </Box>
              {item}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
