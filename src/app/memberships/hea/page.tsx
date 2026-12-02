import type { Metadata } from "next";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CelebrationOutlinedIcon from "@mui/icons-material/CelebrationOutlined";
import { BLUE, sectionFont } from "@/app/Landing/ui";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { AboutAndLinks, Benefits, OtherMembership, pillSx } from "../MembershipDetail";
import { HEA_POST, HEA_WELCOME_IMG, LOGOS, bySlug } from "../data";

const TITLE = "Hydrogen Energy Association member | Hiflux UK";
const DESCRIPTION = "Hiflux UK is a member of the UK Hydrogen Energy Association (HEA) for 2026–27. See our HEA member listing, certificate and welcome announcement.";
const URL = "https://www.hiflux.uk.com/memberships/hea";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", siteName: "Hiflux UK", title: TITLE, description: DESCRIPTION, url: URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Laid out like the HEA's own site (top strip, photo hero, teal call-out bar,
// round-icon benefits), with Hiflux UK's content.
const NAVY = "#27348B";
const TEAL = "#73BFC8";
const GREEN = "#7CB342";

export default function HeaPage() {
  const m = bySlug("hea");
  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff" }}>
      {/* Top strip */}
      <Box sx={{ bgcolor: NAVY, color: "#fff", textAlign: "center", py: 1.25, px: 2 }}>
        <Typography sx={{ fontSize: { xs: "0.95rem", md: "1.15rem" }, color: "inherit" }}>Hiflux UK is a member of the Hydrogen Energy Association, 2026–27.</Typography>
      </Box>

      {/* Photo hero */}
      <Box component="section" sx={{ position: "relative", minHeight: { xs: 480, md: 560 }, display: "flex", alignItems: "center", overflow: "hidden" }}>
        <Image src={m.photo} alt={m.photoAlt} fill priority sizes="100vw" style={{ objectFit: "cover" }} />
        <Box aria-hidden sx={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(20,30,60,0.6) 0%, rgba(20,30,60,0.42) 50%, rgba(20,30,60,0.12) 100%)" }} />
        <Box sx={{ position: "relative", width: "100%", maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 5, md: 6 }, color: "#fff" }}>
          <Box sx={{ mb: 3, "& a, & li, & span": { color: "rgba(255,255,255,0.9) !important" } }}>
            <PageBreadcrumbs items={[{ label: "HEA membership" }]} />
          </Box>
          <Typography sx={{ fontSize: { xs: "1.6rem", md: "2.4rem" }, fontWeight: 400, color: "inherit", lineHeight: 1.1 }}>We are</Typography>
          <Typography component="h1" sx={{ mt: 1, fontSize: { xs: "2.4rem", md: "4rem" }, fontWeight: 700, lineHeight: 1.05, color: "inherit", maxWidth: 780, textShadow: "0 2px 12px rgba(0,0,0,0.25)" }}>
            A member of the Hydrogen Energy Association
          </Typography>
          <Typography sx={{ mt: 2.5, fontSize: { xs: "1rem", md: "1.15rem" }, lineHeight: 1.6, color: "inherit", maxWidth: 720 }}>
            {m.summary} Hiflux Hydrogen Ltd is listed in the HEA member directory for 2026–27.
          </Typography>
          <Box sx={{ mt: 4 }}>
            <Box component="a" href={m.links[0].href} target="_blank" rel="noopener noreferrer" sx={pillSx(GREEN)}>
              View our HEA member listing
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Teal call-out bar */}
      <Box sx={{ bgcolor: TEAL }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 2.5, md: 3.5 }, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: { xs: "1.3rem", md: "1.9rem" }, color: "#13213B", lineHeight: 1.2 }}>View our HEA membership certificate</Typography>
          <Box component="a" href={m.links[1].href} target="_blank" rel="noopener noreferrer" sx={pillSx(GREEN)}>Click here</Box>
        </Box>
      </Box>

      <Benefits ring={NAVY} accent={BLUE} />

      {/* Welcomed by the HEA: their LinkedIn announcement as a post card */}
      <Box component="section" sx={{ position: "relative", overflow: "hidden", py: { xs: 7, md: 11 }, px: { xs: 2, md: 4 }, background: `linear-gradient(135deg, #E6F6F8 0%, #F2FAFC 45%, #EAF1FB 100%)` }}>
        {/* soft HEA-style molecule shapes */}
        <Box aria-hidden sx={{ position: "absolute", width: 420, height: 420, borderRadius: "50%", right: -120, top: -140, background: `radial-gradient(circle, ${TEAL}55 0%, ${TEAL}00 70%)` }} />
        <Box aria-hidden sx={{ position: "absolute", width: 360, height: 360, borderRadius: "50%", left: -140, bottom: -160, background: `radial-gradient(circle, ${GREEN}40 0%, ${GREEN}00 70%)` }} />
        <Box sx={{ position: "relative", maxWidth: 1200, mx: "auto", display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
          <Box>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, bgcolor: GREEN, color: "#fff", fontWeight: 700, fontSize: "0.85rem", px: 1.75, py: 0.6, borderRadius: "999px", mb: 2 }}>
              <CelebrationOutlinedIcon sx={{ fontSize: 18 }} />
              Newest HEA member
            </Box>
            <Typography component="h2" sx={{ fontWeight: 800, fontSize: { xs: "2.3rem", md: "3.4rem" }, lineHeight: 1.05, color: NAVY }}>Welcomed by the HEA</Typography>
            <Box aria-hidden sx={{ display: "flex", gap: 0.75, mt: 2 }}>
              <Box sx={{ width: 56, height: 5, bgcolor: TEAL, borderRadius: "3px" }} />
              <Box sx={{ width: 16, height: 5, bgcolor: GREEN, borderRadius: "3px" }} />
            </Box>
            <Typography sx={{ mt: 2.5, color: "text.primary", opacity: 0.85, fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.75 }}>
              The Hydrogen Energy Association announced Hiflux UK as its newest member on LinkedIn, highlighting our high-pressure
              valves, fittings and tubing for hydrogen refuelling stations, research facilities and test environments.
            </Typography>
            <Box sx={{ mt: 3 }}>
              <Box component="a" href={HEA_POST} target="_blank" rel="noopener noreferrer" sx={pillSx(NAVY)}>
                <OpenInNewIcon sx={{ fontSize: 18 }} />
                View the post on LinkedIn
              </Box>
            </Box>
          </Box>
          <Box component="article" sx={{ bgcolor: "#fff", borderRadius: "14px", border: "1px solid #E0DFDC", boxShadow: "0 30px 70px rgba(39,52,139,0.22), 0 6px 18px rgba(0,0,0,0.06)", overflow: "hidden", maxWidth: 540, justifySelf: { md: "end" }, width: "100%", transition: "transform 0.3s ease", "&:hover": { transform: "translateY(-4px)" } }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, pt: 2 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: "6px", border: "1px solid #E0DFDC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Image src={`${LOGOS}/hea-logo.png`} alt="" width={36} height={36} style={{ height: 36, width: "auto" }} />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: "0.98rem", lineHeight: 1.25 }}>Hydrogen Energy Association</Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "text.secondary" }}>Posted on LinkedIn</Typography>
              </Box>
            </Box>
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography sx={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
                👋 Welcome to <Box component="span" sx={{ color: BLUE, fontWeight: 600 }}>Hiflux UK</Box>!
              </Typography>
              <Typography className="no-caps" sx={{ mt: 0.75, fontSize: "0.9rem", color: BLUE, fontWeight: 600, textTransform: "none !important" }}>
                #Hydrogen #HydrogenEnergy #HEAMembers
              </Typography>
            </Box>
            <Box component="a" href={HEA_POST} target="_blank" rel="noopener noreferrer" sx={{ display: "block", position: "relative", aspectRatio: "1102 / 1108", borderTop: "1px solid #E0DFDC" }}>
              <Image src={HEA_WELCOME_IMG} alt="HEA graphic: Welcoming our newest member of HEA, Hiflux UK, with a quote from Hiflux UK" fill quality={90} sizes="(max-width: 600px) 100vw, 520px" style={{ objectFit: "cover" }} />
            </Box>
          </Box>
        </Box>
      </Box>

      <AboutAndLinks m={m} accent={NAVY} />
      <OtherMembership m={m} accent={NAVY} />
    </Box>
  );
}
