"use client";

/**
 * A large clickable photo, shown instead of the "By ..." rows for a type
 * with nothing to choose (one model, e.g. Thread Lubricant).
 */
import Link from "next/link";
import Image from "next/image";
import { Box } from "@mui/material";
import { BLUE } from "./styles";

type Props = {
  href: string;
  label: string;
  image: string | null | undefined;
  onNavigate?: () => void;
};

export default function TypePhoto({ href, label, image, onNavigate }: Props) {
  return (
    <Box
      component={Link}
      href={href}
      onClick={onNavigate}
      sx={{
        position: "relative",
        display: "block",
        height: 250,
        borderRadius: "8px",
        border: "1px solid #E3ECF5",
        overflow: "hidden",
        background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EEF4FA 65%, #E3ECF5 100%)",
        "& img": { transition: "transform 0.35s ease" },
        "&:hover": { borderColor: BLUE },
        "&:hover img": { transform: "scale(1.04)" },
      }}
    >
      {image && <Image src={image} alt={label} fill sizes="560px" style={{ objectFit: "contain", padding: 20, mixBlendMode: "multiply" }} />}
    </Box>
  );
}
