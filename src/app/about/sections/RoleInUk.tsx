"use client";

import { Box, Typography } from "@mui/material";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { BLUE, GREY_BG } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import { CARD, iconBox } from "./styles";

/**
 * "Our Role In The UK": the six things we do for customers (technical
 * questions, product selection, quotes, documents, orders).
 * The card contents are the ROLE list below.
 */

const ROLE = [
  {
    icon: SupportAgentOutlinedIcon,
    title: "Technical Enquiries",
    text: "A UK contact who answers the technical question in UK working hours, with no time-zone gap mid-conversation.",
  },
  {
    icon: TuneOutlinedIcon,
    title: "Product Selection",
    text: "Matching your application to a part number: pressure rating, orifice, stem, port type and material.",
  },
  {
    icon: FactCheckOutlinedIcon,
    title: "Specification & BOM Review",
    text: "A second pair of eyes before you order: we check part numbers and flag mismatches.",
  },
  {
    icon: RequestQuoteOutlinedIcon,
    title: "Formal Quotations",
    text: "Written and itemised, against your specification.",
  },
  {
    icon: DescriptionOutlinedIcon,
    title: "Documents On Request",
    text: "Catalogues, dimensions, port types and certificates, sent when you need them.",
  },
  {
    icon: LocalShippingOutlinedIcon,
    title: "Orders & After-Sales",
    text: "One named contact from enquiry to delivery, and afterwards.",
  },
];

export function RoleInUk() {
  return (
    <Box component="section" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Why Work With Us"
          title="Our Role In The UK"
          sub="Most of the work happens before the order. Engineers bring a pressure, a medium and a port type; buyers bring a part number to price or a bill of materials to check."
        />
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
          }}
        >
          {ROLE.map((r, i) => (
            <Box
              key={r.title}
              sx={{
                ...CARD,
                p: 3,
                position: "relative",
                overflow: "hidden",
                transition: "box-shadow 0.2s ease, transform 0.2s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 14px 32px rgba(0,40,90,0.10)",
                },
                "&:hover .ic": { bgcolor: BLUE, color: "#fff" },
              }}
            >
              <Typography
                aria-hidden
                sx={{
                  position: "absolute",
                  right: 16,
                  top: 8,
                  fontSize: "3.2rem",
                  fontWeight: 800,
                  color: "rgba(0,114,188,0.08)",
                  lineHeight: 1,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </Typography>
              <Box className="ic" sx={{ ...iconBox(48), transition: "all 0.2s ease" }}>
                <r.icon />
              </Box>
              <Typography sx={{ mt: 2, fontWeight: 800, fontSize: "1.08rem" }}>{r.title}</Typography>
              <Typography
                sx={{
                  mt: 0.75,
                  color: "text.secondary",
                  fontSize: "0.93rem",
                  lineHeight: 1.6,
                }}
              >
                {r.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Wide>
    </Box>
  );
}
