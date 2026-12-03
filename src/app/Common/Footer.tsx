"use client";

import { useState } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Image from "next/image";
import Link from "next/link";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { COMPANY } from "./company";

const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Certifications", href: "/certifications" },
      { label: "HEA Membership", href: "/memberships/hea" },
      { label: "Hydrogen Scotland Membership", href: "/memberships/hydrogen-scotland" },
      { label: "News & Blogs", href: "/news" },
      { label: "Contact Us", href: "/contact" },
      { label: "Product Index", href: "/product-index" },
    ],
  },
  {
    heading: "High Pressure Valves",
    links: [
      {
        label: "Needle Valve",
        href: "/products/high-pressure-valves/ndl-ultra-100k",
      },
      {
        label: "Check Valve",
        href: "/products/high-pressure-valves/chk-ultra-100k",
      },
      {
        label: "Ball Valve",
        href: "/products/high-pressure-valves/ball-med-20k",
      },
      {
        label: "Air Operated Valve",
        href: "/products/high-pressure-valves/aov-nc-60k",
      },
      {
        label: "Safety Valve",
        href: "/products/high-pressure-valves/saf-rel-factory-60k",
      },
    ],
  },
  {
    heading: "High Pressure Fittings & Tubing",
    links: [
      {
        label: "Fitting",
        href: "/products/high-pressure-fittings/fit-ultra-150k",
      },
      {
        label: "Fitting Accessory",
        href: "/products/high-pressure-fittings/acc-ultra-150k",
      },
      {
        label: "Manifold Block",
        href: "/products/high-pressure-fittings/mfb-high-60k",
      },
      { label: "Tube", href: "/products/high-pressure-tubing/tube-ultra-100k" },
      {
        label: "Nipple",
        href: "/products/high-pressure-tubing/nip-ultra-100k",
      },
    ],
  },
  {
    heading: "Union & Adapters",
    links: [
      { label: "Union", href: "/products/union-adapters/unn-ff-60k" },
      {
        label: "Adapter - Male to Male",
        href: "/products/union-adapters/adp-mm-60k",
      },
      {
        label: "Adapter - Male to Female",
        href: "/products/union-adapters/adp-mf-60k",
      },
      {
        label: "Bulkhead Union",
        href: "/products/union-adapters/adp-bulkhead-60k",
      },
      {
        label: "Adapter - LOK to Female",
        href: "/products/union-adapters/adp-lokf-f-20k",
      },
    ],
  },
  {
    heading: "High Pressure Regulators",
    links: [
      {
        label: "General Pressure Regulator",
        href: "/products/high-pressure-regulators/gpr-normal-3000",
      },
      {
        label: "High Pressure Regulator",
        href: "/products/high-pressure-regulators/hpr-10000",
      },
      {
        label: "Back Pressure Regulator",
        href: "/products/high-pressure-regulators/bpr-15000",
      },
      {
        label: "Air Operated Back Pressure Regulator",
        href: "/products/high-pressure-regulators/abpr-10000",
      },
    ],
  },
  {
    heading: "LOK Fittings & Valves",
    links: [
      { label: "LOK Tube", href: "/products/lok-fittings-valves/lok-tube" },
      { label: "LOK Tube Fittings", href: "/products/lok-fittings-valves/lok-tube-fittings" },
      { label: "LOK Valves", href: "/products/lok-fittings-valves/lok-valves" },
    ],
  },
  {
    heading: "Pressure, Temp & Flow",
    links: [
      {
        label: "Pressure Gauge",
        href: "/products/pressure-temp-flow/pressure-gauge",
      },
      {
        label: "Thermocouple",
        href: "/products/pressure-temp-flow/thermocouple",
      },
      { label: "Pump", href: "/products/pressure-temp-flow/pump" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Delivery & Returns", href: "/returns-policy" },
  { label: "Image Credits", href: "/image-credits" },
];

export default function Footer() {
  const theme = useTheme();
  // Phones: link groups fold away behind their headings to keep the footer short.
  const [openCol, setOpenCol] = useState<string | null>(null);

  return (
    <Box
      component="footer"
      sx={{
        // Same rings as the other blue sections, on the footer's darker gradient.
        background: `radial-gradient(circle at 96% 108%, transparent 0 150px, rgba(255,255,255,0.06) 151px 205px, transparent 206px), radial-gradient(circle at 8% -20%, rgba(255,255,255,0.05) 0 120px, transparent 121px), linear-gradient(135deg, ${theme.palette.primary.dark} 0%, #00539B 55%, #062940 100%)`,
        color: "rgba(255,255,255,0.7)",
      }}
    >
      <Box
        sx={{
          maxWidth: "1280px",
          mx: "auto",
          px: { xs: 3, md: 8 },
          py: { xs: 6, md: 8 },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "1.6fr repeat(3, 1fr)",
            lg: "1.4fr repeat(7, 1fr)",
          },
          rowGap: { xs: 0, sm: 5, md: 4, lg: 3 },
          columnGap: { xs: 0, sm: 4, lg: 3 },
        }}
      >
        {/* brand + contact */}
        <Box
          sx={{
            gridColumn: { xs: "auto", sm: "1 / -1", md: "1 / -1", lg: "auto" },
            mb: { xs: 3, sm: 0 },
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}
          >
            <Box sx={{ position: "relative", width: 120, height: 40 }}>
              <Image
                src="https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/logo.png"
                alt="Hiflux logo"
                fill
                style={{ objectFit: "contain", objectPosition: "left" }}
                sizes="120px"
              />
            </Box>
          </Box>

          <Typography
            sx={{ fontSize: "0.85rem", lineHeight: 1.7, mb: 3, maxWidth: 320 }}
          >
            High pressure valves, fittings, and tubing engineered for demanding
            industrial applications — precision built, every time.
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <EmailOutlinedIcon
                sx={{ fontSize: 16, color: "primary.light" }}
              />
              <Typography
                component="a"
                href="mailto:sales@hiflux.uk.com"
                sx={{ fontSize: "0.85rem", color: "inherit", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
              >
                sales@hiflux.uk.com
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PhoneOutlinedIcon
                sx={{ fontSize: 16, color: "primary.light" }}
              />
              <Typography sx={{ fontSize: "0.85rem" }}>
                +44 7369 243459
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <LocationOnOutlinedIcon
                sx={{ fontSize: 16, color: "primary.light", mt: 0.2 }}
              />
              <Typography sx={{ fontSize: "0.85rem", lineHeight: 1.6 }}>
                {COMPANY.office.lines.map((l) => (
                  <Box component="span" key={l} sx={{ display: "block" }}>
                    {l}
                  </Box>
                ))}
              </Typography>
            </Box>
          </Box>

          <Box
            component="a"
            href="/memberships/hea"
            aria-label="HEA"
            sx={{ display: "inline-flex", alignItems: "center", mt: 3, textDecoration: "none" }}
          >
            <Image
              src="https://pblol2.blob.core.windows.net/hiflux/logos/hea-logo.png"
              alt="HEA"
              width={38}
              height={38}
              style={{ objectFit: "contain", height: 38, width: "auto" }}
            />
            <Box component="span" sx={{ ml: 1.25, fontSize: "0.8rem", fontWeight: 600, color: "rgba(255,255,255,0.85)", lineHeight: 1.25 }}>
              Member, Hydrogen
              <br />
              Energy Association
            </Box>
          </Box>
        </Box>

        {/* link columns */}
        {FOOTER_COLUMNS.map((col) => (
          <Box key={col.heading} sx={{ borderBottom: { xs: "1px solid rgba(255,255,255,0.12)", sm: "none" } }}>
            <Typography
              component="button"
              type="button"
              aria-expanded={openCol === col.heading}
              onClick={() => setOpenCol(openCol === col.heading ? null : col.heading)}
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                bgcolor: "transparent",
                border: 0,
                p: 0,
                py: { xs: 1.5, sm: 0 },
                cursor: { xs: "pointer", sm: "default" },
                pointerEvents: { xs: "auto", sm: "none" },
                textAlign: "left",
                fontFamily: "inherit",
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                mb: { xs: 0, sm: 2 },
              }}
            >
              {col.heading}
              <ExpandMoreIcon sx={{ display: { xs: "block", sm: "none" }, fontSize: 20, transition: "transform 0.2s ease", transform: openCol === col.heading ? "rotate(180deg)" : "none" }} />
            </Typography>
            <Box sx={{ display: { xs: openCol === col.heading ? "flex" : "none", sm: "flex" }, flexDirection: "column", gap: 1.1, pb: { xs: 2, sm: 0 } }}>
              {col.links.map((link) => (
                <Typography
                  key={link.label}
                  component={Link}
                  href={link.href}
                  sx={{
                    fontSize: "0.8rem",
                    lineHeight: 1.4,
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                    "&:hover": { color: "primary.light" },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Box>
        ))}
      </Box>

      {/* bottom bar */}
      <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        {/* legal links */}
        <Box
          component="nav"
          aria-label="Legal"
          sx={{
            maxWidth: "1280px",
            mx: "auto",
            px: { xs: 3, md: 8 },
            pt: 3,
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 1.5, sm: 3 },
            justifyContent: { xs: "center", sm: "flex-start" },
          }}
        >
          {LEGAL_LINKS.map((link) => (
            <Typography
              key={link.label}
              component={Link}
              href={link.href}
              sx={{
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                textTransform: "none",
                "&:hover": { color: "primary.light" },
              }}
            >
              {link.label}
            </Typography>
          ))}
        </Box>

        <Box
          sx={{
            maxWidth: "1280px",
            mx: "auto",
            px: { xs: 3, md: 8 },
            py: 3,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.5)",
              textTransform: "none",
            }}
          >
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights
            reserved.
          </Typography>
          <Typography
            sx={{
              fontSize: "0.75rem",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.5)",
              textTransform: "none",
              textAlign: { xs: "center", sm: "right" },
            }}
          >
            Registered in England and Wales, company no. {COMPANY.companyNumber}
            . Registered office: {COMPANY.registeredOffice}. VAT no.{" "}
            {COMPANY.vatDisplay}.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
