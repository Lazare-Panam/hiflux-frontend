"use client";

/**
 * Right-hand column of the Products menu: "By Application" links, then
 * "Guides & Downloads" (PDFs get a PDF icon, everything else a book icon).
 */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import type { NavLink } from "../navData";
import { BLUE, LINE, headingSx, sideLinkSx } from "./styles";

type Props = {
  applications?: NavLink[];
  resources: NavLink[];
  onNavigate?: () => void;
};

export default function SideColumn({ applications, resources, onNavigate }: Props) {
  return (
    <Box sx={{ px: 3, py: 3.5, borderLeft: `1px solid ${LINE}` }}>
      {!!applications?.length && (
        <>
          <Typography sx={{ ...headingSx, borderBottom: "none", pb: 0, mb: 1 }}>By Application</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", mb: 3 }}>
            {applications.map((l) => (
              <Box key={l.href} component={Link} href={l.href} onClick={onNavigate} sx={sideLinkSx}>
                {l.label}
              </Box>
            ))}
          </Box>
        </>
      )}

      {!!resources.length && (
        <>
          <Typography sx={{ ...headingSx, borderBottom: "none", pb: 0, mb: 1 }}>Guides & Downloads</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {resources.map((l) => {
              const pdf = /pdf/i.test(l.label);
              const Icon = pdf ? PictureAsPdfOutlinedIcon : MenuBookOutlinedIcon;
              return (
                <Box
                  key={l.href}
                  component={l.external ? "a" : Link}
                  href={l.href}
                  onClick={onNavigate}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  sx={{ display: "flex", alignItems: "center", gap: 1.25, p: 1.25, borderRadius: "6px", bgcolor: "#F5F8FB", color: "text.primary", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600, lineHeight: 1.3, transition: "background-color 0.15s ease, color 0.15s ease", "&:hover": { bgcolor: "rgba(0,114,188,0.08)", color: BLUE } }}
                >
                  <Icon sx={{ fontSize: 20, color: BLUE, flexShrink: 0 }} />
                  {l.label}
                </Box>
              );
            })}
          </Box>
        </>
      )}
    </Box>
  );
}
