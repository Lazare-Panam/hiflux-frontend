"use client";

/** Left part of the footer: Hiflux logo, one-line intro, email / phone / address, HEA badge. */
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { COMPANY } from "../company";

export default function FooterBrand() {
  return (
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
  );
}
