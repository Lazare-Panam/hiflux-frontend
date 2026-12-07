"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import Wide from "./Wide";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, LINE, RADIUS, outlineButtonSx } from "@/app/Landing/ui";
import { CERT_BASE, CERTIFICATIONS } from "@/app/certifications/data";
import SectionHeader from "./SectionHeader";

/**
 * The manufacturer certificates that apply to a category, as a row of cards
 * (certificate thumbnail, badge, name, issuer) opening the PDF, plus a link to
 * /certifications. Pick the certificates by id from certifications/data.ts.
 */
export default function CertificationsStrip({ ids, sub, bg = "#fff" }: { ids: string[]; sub?: string; bg?: string }) {
  const certs = ids.map((id) => CERTIFICATIONS.find((c) => c.id === id)).filter((c): c is (typeof CERTIFICATIONS)[number] => !!c);
  if (certs.length === 0) return null;
  return (
    <Box component="section" sx={{ bgcolor: bg, py: { xs: 6, md: 9 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Quality"
          title="Certified By The Manufacturer"
          sub={sub}
          aside={
            <Box component={Link} href="/certifications" sx={outlineButtonSx}>
              All Certifications <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </Box>
          }
        />
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: `repeat(${Math.min(certs.length, 5)}, 1fr)` } }}>
          {certs.map((c) => (
            <Box
              key={c.id}
              component="a"
              href={CERT_BASE + c.file}
              target="_blank"
              rel="noopener"
              sx={{
                display: "flex",
                flexDirection: "column",
                border: `1px solid ${LINE}`,
                borderRadius: RADIUS,
                overflow: "hidden",
                bgcolor: "#fff",
                color: "text.primary",
                textDecoration: "none",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                "&:hover": { borderColor: BLUE, boxShadow: "0 10px 24px rgba(0,60,120,0.10)" },
              }}
            >
              <Box sx={{ position: "relative", height: { xs: 150, md: 180 }, bgcolor: "#F4F7FB" }}>
                <Image src={c.image} alt={c.title} fill sizes="(max-width: 600px) 45vw, 18vw" style={{ objectFit: "contain", objectPosition: "center top", padding: 12 }} />
                <Box sx={{ position: "absolute", top: 0, left: 0, bgcolor: BLUE, color: "#fff", px: 1, py: 0.4, fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.06em" }}>{c.badge}</Box>
              </Box>
              <Box sx={{ p: 1.5, borderTop: `1px solid ${LINE}` }}>
                <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", lineHeight: 1.3 }}>{c.name}</Typography>
                <Typography sx={{ mt: 0.5, fontSize: "0.78rem", color: "text.secondary" }}>{c.issuer}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}
