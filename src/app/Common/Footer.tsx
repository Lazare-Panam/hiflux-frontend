"use client";

import { Box, Typography, useTheme } from "@mui/material";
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
      { label: "Latest News", href: "/news" },
      { label: "Contact Us", href: "/contact" },
      { label: "Product Index", href: "/product-index" },
    ],
  },
  {
    heading: "High Pressure Valves",
    links: [
      {
        label: "Needle Valve",
        href: "/series/ndl-ultra-100k",
      },
      {
        label: "Check Valve",
        href: "/series/chk-ultra-100k",
      },
      {
        label: "Ball Valve",
        href: "/series/ball-med-20k",
      },
      {
        label: "Air Operated Valve",
        href: "/series/aov-nc-60k",
      },
      {
        label: "Safety Valve",
        href: "/series/saf-rel-factory-60k",
      },
    ],
  },
  {
    heading: "High Pressure Fittings & Tubing",
    links: [
      {
        label: "Fitting",
        href: "/series/fit-ultra-150k",
      },
      {
        label: "Fitting Accessory",
        href: "/series/acc-ultra-150k",
      },
      {
        label: "Manifold Block",
        href: "/series/mfb-high-60k",
      },
      { label: "Tube", href: "/series/tube-ultra-100k" },
      {
        label: "Nipple",
        href: "/series/nip-ultra-100k",
      },
    ],
  },
  {
    heading: "Union & Adapters",
    links: [
      { label: "Union", href: "/series/unn-ff-60k" },
      {
        label: "Adapter - Male to Male",
        href: "/series/adp-mm-60k",
      },
      {
        label: "Adapter - Male to Female",
        href: "/series/adp-mf-60k",
      },
      {
        label: "Bulkhead Union",
        href: "/series/adp-bulkhead-60k",
      },
      {
        label: "Adapter - LOK to Female",
        href: "/series/adp-lokf-f-20k",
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
        href: "/series/hpr-10000",
      },
      {
        label: "Back Pressure Regulator",
        href: "/series/bpr-15000",
      },
      {
        label: "Air Operated Back Pressure Regulator",
        href: "/series/abpr-10000",
      },
    ],
  },
  {
    heading: "LOK Fittings & Valves",
    links: [
      { label: "LOK Tube", href: "/series/lok-tube" },
      { label: "LOK Tube Fittings", href: "/series/lok-tube-fittings" },
      { label: "LOK Valves", href: "/series/lok-valves" },
    ],
  },
  {
    heading: "Pressure, Temp & Flow",
    links: [
      {
        label: "Pressure Gauge",
        href: "/series/pressure-gauge",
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
];

export default function Footer() {
  const theme = useTheme();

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
          gap: { xs: 5, md: 4, lg: 3 },
        }}
      >
        {/* brand + contact */}
        <Box
          sx={{
            gridColumn: { xs: "auto", sm: "1 / -1", md: "1 / -1", lg: "auto" },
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
            href="https://ukhea.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="HEA"
            sx={{ display: "inline-flex", alignItems: "center", mt: 3 }}
          >
            <Image
              src="/hea-logo.png"
              alt="HEA"
              width={38}
              height={38}
              style={{ objectFit: "contain", height: 38, width: "auto" }}
            />
          </Box>
        </Box>

        {/* link columns */}
        {FOOTER_COLUMNS.map((col) => (
          <Box key={col.heading}>
            <Typography
              sx={{
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                mb: 2,
              }}
            >
              {col.heading}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.1 }}>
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
