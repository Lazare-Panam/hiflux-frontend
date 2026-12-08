"use client";

/**
 * HEA and Hydrogen Scotland membership logos next to the Hiflux logo
 * (desktop only). On the homepage video they turn white.
 */
import Image from "next/image";
import { Box } from "@mui/material";
import { HEADING_FONT } from "./constants";
import { COMPACT_BELOW } from "./styles";

export default function MembershipBadges({ overHero }: { overHero: boolean }) {
  return (
    <Box sx={{ order: { lg: 2 }, display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 1.5 }}>
      {/* One white chip: HEA (named underneath) | Hydrogen Scotland */}
      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
        <Box
          component="a"
          href="/memberships/hea"
          aria-label="Our Hydrogen Energy Association membership"
          sx={{ display: "inline-flex", flexDirection: "column", alignItems: "center", textDecoration: "none" }}
        >
          <Image src="https://pblol2.blob.core.windows.net/hiflux/logos/hea-logo.png" alt="Hydrogen Energy Association" width={32} height={32} style={{ objectFit: "contain", height: 32, width: "auto" }} />
          <Box component="span" sx={{ fontFamily: HEADING_FONT, fontSize: "0.62rem", fontWeight: 800, letterSpacing: "0.08em", color: overHero ? "#fff" : "#1f2a37", lineHeight: 1, mt: 0.25, transition: "color 0.15s ease" }}>
            HEA
          </Box>
        </Box>

        {/* Thin divider line */}
        <Box aria-hidden sx={{ width: "1px", alignSelf: "stretch", bgcolor: overHero ? "rgba(255,255,255,0.35)" : "rgba(15,40,70,0.15)" }} />

        <Box
          component="a"
          href="/memberships/hydrogen-scotland"
          aria-label="Our Hydrogen Scotland membership"
          sx={{ display: "inline-flex", alignItems: "center", [`@media (max-width: ${COMPACT_BELOW}px)`]: { display: "none" } }}
        >
          <Image src="https://pblol2.blob.core.windows.net/hiflux/logos/hydrogen-scotland-logo.png" alt="Hydrogen Scotland member" width={80} height={42} style={{ objectFit: "contain", height: 42, width: "auto", filter: overHero ? "brightness(0) invert(1)" : "none", transition: "filter 0.15s ease" }} />
        </Box>
      </Box>
    </Box>
  );
}
