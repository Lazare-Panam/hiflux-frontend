"use client";

/** Bottom strip of the footer: legal links, copyright and company registration details. */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { COMPANY } from "../company";
import { LEGAL_LINKS } from "./footerData";

export default function FooterBottomBar() {
  return (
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
  );
}
