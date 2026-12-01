"use client";

import { useState } from "react";
import { Box, Typography, InputBase } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { BLUE, CONTENT_MAX, GREY_BG, LINE, PANEL_BLUE, RADIUS, TitleBand, sectionFont, solidButtonSx, whiteButtonSx } from "./ui";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ForumIcon from "@mui/icons-material/Forum";

// Contact (Schwer's "Focus in details" band + consulting panel): blue title
// band, then a light-blue panel with direct contacts beside the quick enquiry
// form. Light surfaces only.
const EMAIL = "sales@hiflux.uk.com";
const PHONE_DISPLAY = "+44 7369 243459";
const PHONE_HREF = "+447369243459";
const CATALOG_PDF = "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf";

const fieldSx = {
  width: "100%",
  px: 1.75,
  py: 1.1,
  borderRadius: RADIUS,
  bgcolor: "#fff",
  border: `1px solid ${LINE}`,
  fontSize: "1rem",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  "&.Mui-focused": { borderColor: "primary.main", boxShadow: "0 0 0 3px rgba(0,114,188,0.12)" },
} as const;

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <Box component="label" htmlFor={htmlFor} sx={{ display: "block", mb: 0.75, fontSize: "0.95rem", fontWeight: 600, color: "text.primary" }}>
      {children}
    </Box>
  );
}

export default function ContactCTA() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Frontend-only enquiry handoff: open the visitor's mail client with the
  // form contents prefilled to sales@. No backend/API involved.
  const mailtoHref =
    `mailto:${EMAIL}` +
    `?subject=${encodeURIComponent(`Website enquiry${name ? ` from ${name}` : ""}`)}` +
    `&body=${encodeURIComponent(`${message}\n\n---\nName: ${name}\nEmail: ${email}`)}`;

  const contacts = [
    { Icon: PhoneOutlinedIcon, label: "Call us", value: PHONE_DISPLAY, href: `tel:${PHONE_HREF}`, aria: `Call ${PHONE_DISPLAY}` },
    { Icon: EmailOutlinedIcon, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, aria: `Email ${EMAIL}` },
    { Icon: MenuBookOutlinedIcon, label: "Catalogue", value: "Download the PDF", href: CATALOG_PDF, external: true, aria: "Download the catalogue" },
  ];

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", pb: { xs: 7, md: 10 } }}>
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
        <TitleBand>Talk to our team</TitleBand>

        {/* Schwer's "Focus in details" row: big two-tone icon panel | blue consulting panel */}
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
          <Box sx={{ position: "relative", minHeight: { xs: 240, md: 380 }, bgcolor: "#E4EAF1", overflow: "hidden" }}>
            <Image src="https://pblol2.blob.core.windows.net/hiflux/Homepage/consulting-headset.jpg" alt="Hiflux UK customer service team on the phone" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "40% center" }} />
            {/* Two-tone badge, like Schwer's chat icon on the photo */}
            <Box aria-hidden sx={{ position: "absolute", left: { xs: 16, md: 28 }, top: { xs: 16, md: 28 }, width: 78, height: 70, bgcolor: "rgba(255,255,255,0.92)", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <SupportAgentIcon sx={{ fontSize: 46, color: "primary.main" }} />
              <ForumIcon sx={{ position: "absolute", right: 6, top: 5, fontSize: 22, color: "#9AA4B0" }} />
            </Box>
          </Box>
          <Box sx={{ bgcolor: BLUE, color: "#fff", px: { xs: 3, md: 6 }, py: { xs: 4, md: 5 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.1, color: "inherit" }}>
              Consulting and service
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: 600, fontSize: "1.05rem", color: "rgba(255,255,255,0.92)" }}>
              Questions about a series, a pressure rating or a project?
            </Typography>
            <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              <Box component="a" href={`tel:${PHONE_HREF}`} sx={whiteButtonSx}>
                <PhoneOutlinedIcon sx={{ fontSize: 18 }} />
                {PHONE_DISPLAY}
              </Box>
              <Box component="a" href={`mailto:${EMAIL}`} sx={{ ...whiteButtonSx, bgcolor: "transparent", color: "#fff", borderColor: "rgba(255,255,255,0.85)", "&:hover": { bgcolor: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "#fff" } }}>
                <EmailOutlinedIcon sx={{ fontSize: 18 }} />
                {EMAIL}
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Divider heading, like Schwer's "We look forward to hearing from you!" */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 3, my: { xs: 4, md: 5 } }}>
          <Box sx={{ flex: 1, height: "1px", bgcolor: LINE }} />
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.3rem", md: "1.6rem" }, textAlign: "center" }}>
            We look forward to hearing from you
          </Typography>
          <Box sx={{ flex: 1, height: "1px", bgcolor: LINE }} />
        </Box>
      </Box>

      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        }}
      >
        {/* Copy + direct contacts */}
        <Box sx={{ bgcolor: PANEL_BLUE, px: { xs: 3, md: 5 }, py: { xs: 4, md: 5.5 } }}>
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.6rem", md: "2rem" }, lineHeight: 1.15 }}>
            Send us your specification
          </Typography>
          <Typography sx={{ mt: 1.5, color: "text.secondary", fontSize: "1.05rem", lineHeight: 1.6 }}>
            Whether it&apos;s a single valve or a full system, send your pressure rating, connection type and material
            requirement. We&apos;ll confirm availability and pricing, and supply certificates on request.
          </Typography>

          <Box sx={{ mt: 3.5, display: "grid", gap: 1.25 }}>
            {contacts.map(({ Icon, label, value, href, external, aria }) => (
              <Box
                key={label}
                component="a"
                href={href}
                aria-label={aria}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.75,
                  p: 1.25,
                  pr: 2,
                  borderRadius: RADIUS,
                  bgcolor: "#fff",
                  border: `1px solid ${LINE}`,
                  color: "text.primary",
                  textDecoration: "none",
                  transition: "border-color 0.2s ease",
                  "&:hover": { borderColor: "primary.main" },
                  "&:hover .go": { transform: "translateX(3px)" },
                }}
              >
                <Box sx={{ width: 42, height: 42, borderRadius: RADIUS, bgcolor: "primary.main", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon sx={{ fontSize: 22 }} />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontSize: "0.85rem", color: "text.secondary", fontWeight: 500 }}>{label}</Typography>
                  <Typography sx={{ fontWeight: 700, fontSize: "1.05rem", wordBreak: "break-word" }}>{value}</Typography>
                </Box>
                <ArrowForwardIcon className="go" sx={{ fontSize: 18, color: "primary.main", transition: "transform 0.2s ease" }} />
              </Box>
            ))}
          </Box>
        </Box>

        {/* Quick enquiry form: opens a prefilled email on submit */}
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailtoHref;
          }}
          sx={{ bgcolor: GREY_BG, px: { xs: 3, md: 5 }, py: { xs: 4, md: 5.5 } }}
        >
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.4rem", md: "1.6rem" } }}>
            Quick enquiry
          </Typography>
          <Typography sx={{ mt: 0.5, mb: 2.5, color: "text.secondary", fontSize: "1rem" }}>
            We usually reply within one working day.
          </Typography>
          <Box sx={{ display: "grid", gap: 2 }}>
            <Box>
              <Label htmlFor="cta-name">Full name</Label>
              <InputBase id="cta-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" autoComplete="name" sx={fieldSx} />
            </Box>
            <Box>
              <Label htmlFor="cta-email">Email address</Label>
              <InputBase id="cta-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@company.com" autoComplete="email" sx={fieldSx} />
            </Box>
            <Box>
              <Label htmlFor="cta-message">What do you need?</Label>
              <InputBase
                id="cta-message"
                multiline
                minRows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Part numbers, pressure, tube size, quantity…"
                sx={{ ...fieldSx, alignItems: "flex-start" }}
              />
            </Box>
            <Box component="button" type="submit" sx={{ ...solidButtonSx, py: 1.35, fontFamily: "inherit", fontSize: "1.05rem", cursor: "pointer" }}>
              Send enquiry <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </Box>
            <Typography sx={{ textAlign: "center", fontSize: "0.95rem", color: "text.secondary" }}>
              Bigger project?{" "}
              <Link href="/contact" style={{ color: "#0072BC", fontWeight: 700 }}>
                Use the full enquiry form
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
