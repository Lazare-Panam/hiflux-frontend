"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import type { SvgIconComponent } from "@mui/icons-material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { CONTENT_MAX, GREY_BG, LINE, SectionTitle, sectionFont } from "./ui";

// "Hiflux UK FAQ" (Schwer's online store FAQ): plain accordion on a grey band.
// Every answer restates information already published elsewhere on the site;
// nothing new is promised (no delivery times, payment terms or prices).
const FAQS: FaqItem[] = [
  {
    q: "How do I order?",
    Icon: ShoppingCartOutlinedIcon,
    a: (
      <>
        Standard items with an online price can be added to your cart in the <Link href="/shop">shop</Link>. For projects,
        larger quantities or items without a price, send us an <Link href="/contact">enquiry</Link> and we will quote.
      </>
    ),
  },
  {
    q: "Are you an authorised HIFLUX distributor?",
    Icon: VerifiedUserOutlinedIcon,
    a: "Yes. Hiflux UK is the authorised UK and EU distributor for HIFLUX Co., Ltd of Daejeon, South Korea, and supplies genuine HIFLUX product.",
  },
  {
    q: "Do products come with certificates?",
    Icon: DescriptionOutlinedIcon,
    a: (
      <>
        Manufacturer material certificates, traceable to the batch, are available on request. Tell us which documents
        you need when you order. Company certificates can be downloaded on our{" "}
        <Link href="/certifications">certifications page</Link>.
      </>
    ),
  },
  {
    q: "What pressure ratings do you cover?",
    Icon: SpeedOutlinedIcon,
    a: "Cone and thread valves, fittings and tubing from 10,000 to 150,000 psi, regulators up to 20,000 psi and LOK double-ferrule fittings and valves up to 6,000 psi.",
  },
  {
    q: "Which materials are available?",
    Icon: ScienceOutlinedIcon,
    a: "316 stainless steel as standard, with Hastelloy, Inconel 600/625/825, Nickel 200 and Titanium available where the service requires them.",
  },
  {
    q: "How quickly will you reply?",
    Icon: ScheduleOutlinedIcon,
    a: "We usually reply within one working day, and lead times are quoted up front with your quote.",
  },
  {
    q: "Do you supply outside the UK?",
    Icon: PublicOutlinedIcon,
    a: "Yes. We supply and support customers and projects across the UK and the EU.",
  },
  {
    q: "Where can I download the catalogue?",
    Icon: MenuBookOutlinedIcon,
    a: (
      <>
        The full HIFLUX catalogue is available as a{" "}
        <a href="https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf" target="_blank" rel="noopener noreferrer">
          PDF download
        </a>
        .
      </>
    ),
  },
  {
    q: "Can I return an item?",
    Icon: AssignmentReturnOutlinedIcon,
    a: (
      <>
        Please see our <Link href="/returns-policy">delivery and returns policy</Link> for details.
      </>
    ),
  },
  {
    q: "Who should I contact with a question?",
    Icon: SupportAgentOutlinedIcon,
    a: (
      <>
        Email <a href="mailto:sales@hiflux.uk.com">sales@hiflux.uk.com</a> or call <a href="tel:+447369243459">+44 7369 243459</a>.
      </>
    ),
  },
];

export type FaqItem = { q: string; Icon: SvgIconComponent; a: React.ReactNode };

export default function HomeFaq() {
  return <FaqSection title="Hiflux UK FAQ" items={FAQS} />;
}

/** The one FAQ design used site-wide: icon per question, one answer open at a time. */
export function FaqSection({ title, items, bg = GREY_BG }: { title: React.ReactNode; items: FaqItem[]; bg?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const FAQS = items;

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: bg, py: { xs: 7, md: 10 } }}>
      <SectionTitle>{title}</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
        <Box sx={{ bgcolor: "#fff", border: `1px solid ${LINE}` }}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <Box key={f.q} sx={{ borderTop: i === 0 ? "none" : `1px solid ${LINE}` }}>
                <Box
                  component="button"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    px: { xs: 2, md: 3 },
                    py: 1.75,
                    border: 0,
                    bgcolor: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                    fontWeight: 600,
                    fontSize: { xs: "1rem", md: "1.08rem" },
                    color: isOpen ? "primary.main" : "text.primary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <Box aria-hidden sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: "3px", bgcolor: isOpen ? "primary.main" : "#EAF3FB", color: isOpen ? "#fff" : "primary.main", display: "flex", alignItems: "center", justifyContent: "center", transition: "background-color 0.2s ease, color 0.2s ease" }}>
                    <f.Icon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box component="span" sx={{ flex: 1 }}>{f.q}</Box>
                  {isOpen ? <RemoveIcon sx={{ fontSize: 22 }} /> : <AddIcon sx={{ fontSize: 22 }} />}
                </Box>
                {isOpen && (
                  <Typography
                    id={id}
                    component="div"
                    sx={{ px: { xs: 2, md: 3 }, pl: { xs: 9, md: 10 }, pb: 2.25, color: "text.secondary", fontSize: "1rem", lineHeight: 1.6, "& a": { color: "primary.main", fontWeight: 600 } }}
                  >
                    {f.a}
                  </Typography>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
