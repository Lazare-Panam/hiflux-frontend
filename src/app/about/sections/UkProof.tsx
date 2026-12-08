"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { COMPANY } from "@/app/Common/company";
import { BLUE } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import SwipeRail from "@/app/products/components/sections/SwipeRail";
import { CARD, iconBox } from "./styles";

/**
 * "A UK Company You Can Check": six cards with facts anyone can verify
 * about Hiflux UK (company register, VAT, office, memberships, phone).
 * The card contents are the UK_PROOF list below.
 */

type Proof = { title: string; text: React.ReactNode; link?: { label: string; href: string; external?: boolean } } & ({ icon: typeof PlaceOutlinedIcon; logo?: never } | { logo: string; icon?: never });

/** Things anyone can check about Hiflux UK: the company record, VAT,
 *  office, memberships and how to reach us. Only facts already stated
 *  elsewhere on the site (footer, contact, memberships pages). */
const UK_PROOF: Proof[] = [
  {
    icon: AccountBalanceOutlinedIcon,
    title: "Registered In England & Wales",
    text: `${COMPANY.legalName}, company number ${COMPANY.companyNumber}. Look us up on the public register.`,
    link: { label: "Check On Companies House", href: `https://find-and-update.company-information.service.gov.uk/company/${COMPANY.companyNumber}`, external: true },
  },
  {
    icon: ReceiptLongOutlinedIcon,
    title: "UK VAT Registered",
    text: `VAT number ${COMPANY.vatDisplay}. Prices are shown online in pounds for every model.`,
    link: { label: "Browse Prices", href: "/products" },
  },
  {
    icon: PlaceOutlinedIcon,
    title: "Office In Bicester, Oxfordshire",
    text: `${COMPANY.office.street}, ${COMPANY.office.locality} ${COMPANY.office.postcode}. Registered office: ${COMPANY.registeredOffice}.`,
    link: { label: "Contact Us", href: "/contact" },
  },
  {
    logo: "https://pblol2.blob.core.windows.net/hiflux/logos/hea-logo.png",
    title: "Hydrogen Energy Association Member",
    text: "Listed in the HEA member directory for 2026–27, and welcomed by the HEA as a new member.",
    link: { label: "See Our HEA Membership", href: "/memberships/hea" },
  },
  {
    logo: "https://pblol2.blob.core.windows.net/hiflux/logos/hydrogen-scotland-logo.png",
    title: "Hydrogen Scotland Member",
    text: "A member for 2026–27 of the membership body for Scotland's hydrogen sector.",
    link: { label: "See Our Membership", href: "/memberships/hydrogen-scotland" },
  },
  {
    icon: PhoneInTalkOutlinedIcon,
    title: "A UK Number That Answers",
    text: (
      <>
        Call +44 7369 243459 or email <span className="no-caps">sales@hiflux.uk.com</span>. We usually reply within one working day.
      </>
    ),
    link: { label: "Send An Enquiry", href: "/contact" },
  },
];

export function UkProof() {
  return (
    <Box component="section" sx={{ bgcolor: "#fff", py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Hiflux UK"
          title="A UK Company You Can Check"
          sub="HIFLUX makes the products in Korea. Hiflux UK is the British company that sells and supports them here, and everything below can be checked."
        />
        <SwipeRail cardWidth="80%" sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" } }}>
          {UK_PROOF.map((p) => (
            <Box
              key={p.title}
              sx={{
                ...CARD,
                p: 3,
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
                "&:hover": { transform: "translateY(-3px)", boxShadow: "0 14px 32px rgba(0,40,90,0.10)" },
              }}
            >
              <Box sx={{ height: 48, display: "flex", alignItems: "center" }}>
                {p.logo ? (
                  <Image src={p.logo} alt="" width={120} height={48} style={{ objectFit: "contain", objectPosition: "left center", height: 44, width: "auto" }} />
                ) : (
                  p.icon && <Box sx={iconBox(48)}><p.icon /></Box>
                )}
              </Box>
              <Typography sx={{ mt: 2, fontWeight: 800, fontSize: "1.08rem" }}>{p.title}</Typography>
              <Typography sx={{ mt: 0.75, color: "text.secondary", fontSize: "0.93rem", lineHeight: 1.6, flex: 1 }}>{p.text}</Typography>
              {p.link && (
                <Box
                  component={p.link.external ? "a" : Link}
                  href={p.link.href}
                  {...(p.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  sx={{
                    mt: 2,
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.6,
                    fontWeight: 700,
                    fontSize: "0.92rem",
                    color: BLUE,
                    textDecoration: "none",
                    "&:hover .arr": { transform: "translateX(3px)" },
                  }}
                >
                  {p.link.label}
                  {p.link.external ? <OpenInNewIcon sx={{ fontSize: 16 }} /> : <ArrowForwardIcon className="arr" sx={{ fontSize: 17, transition: "transform 0.2s ease" }} />}
                </Box>
              )}
            </Box>
          ))}
        </SwipeRail>
      </Wide>
    </Box>
  );
}
