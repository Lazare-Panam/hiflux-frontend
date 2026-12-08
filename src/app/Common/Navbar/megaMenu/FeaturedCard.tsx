"use client";

/**
 * The product card on the right of the hovered type (like the product card in
 * HIFLUX's shop menu): photo, "Up To ... Psi" badge, the featured part number
 * with its specs, and "View Details".
 */
import Link from "next/link";
import Image from "next/image";
import { Box } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE } from "./styles";
import type { MenuEntry } from "./menuData";

type Props = {
  /** The type's page, used when there is no featured model. */
  href: string;
  label: string;
  /** API data for this type (undefined while loading). */
  entry: MenuEntry | undefined;
  onNavigate?: () => void;
};

export default function FeaturedCard({ href, label, entry, onNavigate }: Props) {
  return (
    <Box
      component={Link}
      href={entry?.featured?.href ?? href}
      onClick={onNavigate}
      sx={{
        display: "flex",
        flexDirection: "column",
        borderRadius: "8px",
        border: "1px solid #E3ECF5",
        overflow: "hidden",
        color: "text.primary",
        textDecoration: "none",
        transition: "box-shadow 0.2s ease, border-color 0.2s ease",
        "& img": { transition: "transform 0.35s ease" },
        "&:hover": { borderColor: BLUE, boxShadow: "0 10px 24px rgba(0,30,70,0.10)" },
        "&:hover img": { transform: "scale(1.05)" },
        "&:hover .details": { color: BLUE },
      }}
    >
      {/* Top half: photo (or a pale circle if there is none) + pressure badge */}
      <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 170, background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EEF4FA 70%, #E3ECF5 100%)" }}>
        {entry?.image ? (
          <Image src={entry.image} alt={label} width={150} height={150} style={{ objectFit: "contain", width: "auto", height: "auto", maxWidth: "88%", maxHeight: "85%", mixBlendMode: "multiply" }} />
        ) : (
          <Box sx={{ width: 110, height: 110, borderRadius: "50%", bgcolor: "rgba(0,114,188,0.06)" }} />
        )}
        {entry?.maxPsi && (
          <Box sx={{ position: "absolute", top: 10, left: 10, px: 1, py: 0.35, borderRadius: "3px", bgcolor: BLUE, color: "#fff", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.04em" }}>
            Up To {entry.maxPsi.toLocaleString("en-GB")} Psi
          </Box>
        )}
      </Box>

      {/* Bottom half: part number and specs */}
      <Box sx={{ px: 2, py: 1.5, flex: 1, display: "flex", flexDirection: "column", bgcolor: "#fff" }}>
        {entry?.featured ? (
          <>
            <Box sx={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "text.secondary" }}>Featured Model</Box>
            {/* textTransform "none" keeps part numbers exactly as written */}
            <Box sx={{ fontWeight: 800, fontSize: "1.05rem", color: BLUE, mt: 0.25, mb: 0.75, textTransform: "none" }}>No. {entry.featured.partNo}</Box>
            {entry.featured.specs.map((t) => (
              <Box key={t} sx={{ fontSize: "0.8rem", color: "text.secondary", lineHeight: 1.55, textTransform: "none" }}>{t}</Box>
            ))}
          </>
        ) : (
          <Box sx={{ fontWeight: 700, fontSize: "0.95rem" }}>{label}</Box>
        )}
        <Box className="details" sx={{ mt: "auto", pt: 1.25, display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: "0.85rem", fontWeight: 700, color: "text.primary", transition: "color 0.15s ease" }}>
          View Details <ArrowForwardIcon sx={{ fontSize: 15 }} />
        </Box>
      </Box>
    </Box>
  );
}
