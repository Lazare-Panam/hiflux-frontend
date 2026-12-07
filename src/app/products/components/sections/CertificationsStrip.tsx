"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import Wide from "./Wide";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import { BLUE, LINE, outlineButtonSx } from "@/app/Landing/ui";
import { CERT_BASE, CERTIFICATIONS } from "@/app/certifications/data";
import SectionHeader from "./SectionHeader";
import SwipeRail from "./SwipeRail";

/**
 * The manufacturer certificates that apply to a category, opening the PDF,
 * plus a link to /certifications. Each card shows the certificate as a straight sheet
 * of paper on a soft blue panel, with its name, issuer, number and validity.
 * Up to three certificates sit side by side as wide cards (sheet left, details
 * right); more stack the sheet above the details. On phones they swipe.
 * Pick the certificates by id from certifications/data.ts.
 */
export default function CertificationsStrip({ ids, sub, bg = "#fff" }: { ids: string[]; sub?: string; bg?: string }) {
  const certs = ids.map((id) => CERTIFICATIONS.find((c) => c.id === id)).filter((c): c is (typeof CERTIFICATIONS)[number] => !!c);
  if (certs.length === 0) return null;
  const wide = certs.length <= 3;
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
        <SwipeRail
          cardWidth="80%"
          sx={{
            display: "grid",
            gap: { sm: 2, md: 2.5 },
            gridTemplateColumns: { sm: "repeat(2, 1fr)", md: `repeat(${Math.min(certs.length, 5)}, 1fr)` },
          }}
        >
          {certs.map((c) => (
            <Box
              key={c.id}
              component="a"
              href={CERT_BASE + c.file}
              target="_blank"
              rel="noopener"
              aria-label={`${c.name} (PDF)`}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: wide ? "row" : "column" },
                border: `1px solid ${LINE}`,
                borderRadius: "8px",
                overflow: "hidden",
                bgcolor: "#fff",
                color: "text.primary",
                textDecoration: "none",
                boxShadow: "0 8px 24px rgba(0,40,90,0.06)",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
                "&:hover": { borderColor: BLUE, boxShadow: "0 18px 40px rgba(0,60,120,0.14)", transform: "translateY(-3px)" },
                "&:hover .sheet": { transform: "translateY(-4px)" },
                "&:hover .go": { color: BLUE },
                "&:hover .go svg": { transform: "translateX(3px)" },
              }}
            >
              {/* The certificate as a sheet of paper on a soft blue panel */}
              <Box
                sx={{
                  position: "relative",
                  flexShrink: 0,
                  width: { xs: "100%", md: wide ? "42%" : "100%" },
                  minHeight: { xs: 210, md: wide ? 250 : 220 },
                  display: "grid",
                  placeItems: "center",
                  py: 2.5,
                  background: "radial-gradient(120% 90% at 50% 15%, #FFFFFF 0%, #EAF2FA 55%, #DCE9F5 100%)",
                  borderRight: { md: wide ? `1px solid ${LINE}` : "none" },
                  borderBottom: { xs: `1px solid ${LINE}`, md: wide ? "none" : `1px solid ${LINE}` },
                }}
              >
                <Box
                  className="sheet"
                  sx={{
                    position: "relative",
                    width: { xs: 128, md: wide ? 140 : 124 },
                    aspectRatio: "600 / 825",
                    bgcolor: "#fff",
                    borderRadius: "2px",
                    boxShadow: "0 1px 2px rgba(0,30,60,0.10), 0 12px 28px rgba(0,40,90,0.20)",
                    transition: "transform 0.35s ease",
                    overflow: "hidden",
                  }}
                >
                  <Image src={c.image} alt={c.title} fill sizes="160px" style={{ objectFit: "cover" }} />
                </Box>
                <Box sx={{ position: "absolute", top: 12, left: 12, px: 1, py: 0.35, borderRadius: "4px", bgcolor: BLUE, color: "#fff", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.06em" }}>
                  {c.badge}
                </Box>
              </Box>

              {/* Name, issuer, number, validity */}
              <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", p: { xs: 2, md: wide ? 2.5 : 2 } }}>
                <Typography sx={{ fontWeight: 800, fontSize: { xs: "0.98rem", md: wide ? "1.08rem" : "0.95rem" }, lineHeight: 1.3 }}>{c.name}</Typography>
                <Typography sx={{ mt: 0.5, fontSize: "0.8rem", color: "text.secondary", lineHeight: 1.45 }}>{c.issuer}</Typography>
                <Box sx={{ mt: 1.75, pt: 1.5, borderTop: `1px dashed ${LINE}`, display: "grid", rowGap: 0.75 }}>
                  <Meta label="Certificate No." value={c.number} mono />
                  <Meta label="Validity" value={c.validity} />
                </Box>
                <Box className="go" sx={{ mt: "auto", pt: 2, display: "inline-flex", alignItems: "center", gap: 0.75, fontSize: "0.85rem", fontWeight: 700, color: "text.primary", transition: "color 0.15s ease" }}>
                  <PictureAsPdfOutlinedIcon sx={{ fontSize: 18, color: BLUE }} />
                  View Certificate
                  <ArrowForwardIcon sx={{ fontSize: 16, transition: "transform 0.15s ease" }} />
                </Box>
              </Box>
            </Box>
          ))}
        </SwipeRail>
      </Wide>
    </Box>
  );
}

function Meta({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <Box>
      <Box sx={{ fontSize: "0.66rem", fontWeight: 800, letterSpacing: "0.1em", color: "text.secondary" }}>{label}</Box>
      <Box
        className={mono ? "no-caps" : undefined}
        sx={{
          mt: 0.2,
          fontSize: "0.8rem",
          fontWeight: 600,
          lineHeight: 1.4,
          wordBreak: "break-word",
          ...(mono ? { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: "0.76rem" } : {}),
        }}
      >
        {value}
      </Box>
    </Box>
  );
}
