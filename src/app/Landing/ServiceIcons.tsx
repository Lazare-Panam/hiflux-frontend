"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import LaptopIcon from "@mui/icons-material/Laptop";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LanguageIcon from "@mui/icons-material/Language";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import CurrencyPoundIcon from "@mui/icons-material/CurrencyPound";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PlaceIcon from "@mui/icons-material/Place";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import DesktopWindowsIcon from "@mui/icons-material/DesktopWindows";
import SmsIcon from "@mui/icons-material/Sms";
import StraightenIcon from "@mui/icons-material/Straighten";
import SettingsIcon from "@mui/icons-material/Settings";
import EditIcon from "@mui/icons-material/Edit";
import GppGoodIcon from "@mui/icons-material/GppGood";
import { CONTENT_MAX, LINE, sectionFont } from "./ui";

// Schwer-style service strip: big filled two-tone illustrations (Hiflux blue
// with light grey) built from layered icons, and left-ruled labels underneath.
const BLUE = "#0072BC";
const GREY = "#B9C1CA";
const W = 150;
const H = 130;

type Part = { node: React.ReactNode; x: number; y: number };
const at = (node: React.ReactNode, x: number, y: number): Part => ({ node, x, y });

const ITEMS: { label: string; href: string; parts: Part[] }[] = [
  {
    label: "Genuine HIFLUX products",
    href: "/about",
    parts: [
      at(<Image src="https://pblol2.blob.core.windows.net/valvenok-images/brands/hiflux-logo.png" alt="" width={118} height={30} style={{ width: 118, height: "auto" }} />, 0, 64),
      at(<GppGoodIcon sx={{ fontSize: 50, color: GREY }} />, 98, 0),
    ],
  },
  {
    label: "Online shop",
    href: "/shop",
    parts: [
      at(<LaptopIcon sx={{ fontSize: 128, color: BLUE }} />, 0, 6),
      at(<ShoppingCartIcon sx={{ fontSize: 46, color: "#fff" }} />, 41, 36),
      at(<LanguageIcon sx={{ fontSize: 58, color: GREY }} />, 92, 0),
    ],
  },
  {
    label: "Prices online for standard items",
    href: "/shop",
    parts: [
      at(<LocalOfferIcon sx={{ fontSize: 118, color: BLUE }} />, 0, 10),
      at(<CurrencyPoundIcon sx={{ fontSize: 56, color: GREY }} />, 92, 0),
    ],
  },
  {
    label: "UK & EU delivery",
    href: "/returns-policy",
    parts: [
      at(<LocalShippingIcon sx={{ fontSize: 112, color: BLUE }} />, 0, 24),
      at(<PlaceIcon sx={{ fontSize: 62, color: GREY }} />, 90, 0),
    ],
  },
  {
    label: "Consulting and service",
    href: "/contact",
    parts: [
      at(<SupportAgentIcon sx={{ fontSize: 96, color: BLUE }} />, 0, 34),
      at(<DesktopWindowsIcon sx={{ fontSize: 74, color: BLUE }} />, 64, 56),
      at(<SmsIcon sx={{ fontSize: 50, color: GREY }} />, 92, 0),
    ],
  },
  {
    label: "Technical information",
    href: "/news/high-pressure-cone-and-thread-fittings-guide",
    parts: [
      at(<StraightenIcon sx={{ fontSize: 96, color: GREY, transform: "rotate(90deg)" }} />, -4, 20),
      at(<EditIcon sx={{ fontSize: 46, color: GREY }} />, 6, 70),
      at(<SettingsIcon sx={{ fontSize: 96, color: BLUE }} />, 58, 20),
    ],
  },
];

export default function ServiceIcons() {
  return (
    <Box component="section" aria-label="Our services" sx={{ ...sectionFont, bgcolor: "#fff", pt: { xs: 4, md: 8 }, pb: { xs: 5, md: 12 } }}>
      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gridTemplateColumns: { xs: "repeat(3, 1fr)", lg: "repeat(6, 1fr)" },
          columnGap: { xs: 1, md: 0 },
          rowGap: { xs: 3.5, md: 6 },
        }}
      >
        {ITEMS.map(({ label, href, parts }) => (
          <Box
            key={label}
            component={Link}
            href={href}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: { xs: 1.25, md: 3 },
              textDecoration: "none",
              color: "text.primary",
              "&:hover .icw": { transform: "translateY(-4px)" },
              "&:hover .label": { color: "primary.main" },
            }}
          >
            {/* Phones: half-size icon in a half-size box, three across */}
            <Box className="icw" aria-hidden sx={{ width: { xs: W * 0.5, md: W }, height: { xs: H * 0.5, md: H }, transition: "transform 0.25s ease" }}>
            <Box sx={{ position: "relative", width: W, height: H, transform: { xs: "scale(0.5)", md: "none" }, transformOrigin: "top left" }}>
              {parts.map((p, i) => (
                <Box key={i} sx={{ position: "absolute", left: p.x, top: p.y, lineHeight: 0 }}>
                  {p.node}
                </Box>
              ))}
            </Box>
            </Box>
            <Typography
              className="label"
              sx={{
                alignSelf: "stretch",
                fontSize: { xs: "0.84rem", md: "0.98rem" },
                fontWeight: { xs: 500, md: 400 },
                lineHeight: 1.3,
                textAlign: { xs: "center", md: "left" },
                pl: { xs: 0, md: 2 },
                ml: { lg: 2 },
                borderLeft: { xs: "none", md: `1px solid ${LINE}` },
                py: { xs: 0, md: 0.75 },
                transition: "color 0.2s ease",
              }}
            >
              {label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
