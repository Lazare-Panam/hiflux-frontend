import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { BLUE, CONTENT_MAX, LINE, SectionTitle, StudioBackdrop, outlineButtonSx, sectionFont, solidButtonSx } from "@/app/Landing/ui";

const TITLE = "Memberships: Hydrogen Energy Association and Hydrogen Scotland | Hiflux UK";
const DESCRIPTION =
  "Hiflux UK is a member of the Hydrogen Energy Association (HEA) and Hydrogen Scotland for 2026–27. See our member listings and certificate.";
const URL = "https://www.hiflux.uk.com/memberships";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", siteName: "Hiflux UK", title: TITLE, description: DESCRIPTION, url: URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const LOGOS = "https://pblol2.blob.core.windows.net/hiflux/logos";
const HEA_WELCOME_IMG = "https://pblol2.blob.core.windows.net/hiflux/logos/hea-welcome-hiflux.webp";
const HEA_POST = "https://www.linkedin.com/posts/hydrogen-hydrogenenergy-hydrogeninfrastructure-share-7533832682963755008-iH1t/";

// Facts here match the HEA member listing (ukhea.co.uk) and the HEA
// certificate already on the site; nothing else is claimed.
const MEMBERSHIPS = [
  {
    id: "hea",
    name: "Hydrogen Energy Association",
    short: "HEA",
    logo: `${LOGOS}/hea-logo.png`,
    logoHeight: 96,
    palette: "lavender" as const,
    period: "Member 2026–27",
    text: "The UK Hydrogen Energy Association brings together companies working across hydrogen production, storage, distribution and refuelling. Hiflux Hydrogen Ltd is listed in the HEA member directory, and the HEA welcomed us as a new member on LinkedIn.",
    links: [
      { label: "HEA member listing", domain: "ukhea.co.uk", href: "https://ukhea.co.uk/members/hiflux-hydrogen-ltd/", primary: true, Icon: OpenInNewIcon },
      { label: "Membership certificate", domain: "PDF", href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/Hiflux_HEA.pdf", primary: false, Icon: DescriptionOutlinedIcon },
      { label: "Welcome announcement", domain: "linkedin.com", href: HEA_POST, primary: false, Icon: CampaignOutlinedIcon },
    ],
    site: { label: "ukhea.co.uk", href: "https://ukhea.co.uk/" },
  },
  {
    id: "hydrogen-scotland",
    name: "Hydrogen Scotland",
    short: "Hydrogen Scotland",
    logo: `${LOGOS}/hydrogen-scotland-logo.png`,
    logoHeight: 80,
    palette: "blue" as const,
    period: "Member 2026–27",
    text: "Hydrogen Scotland is the membership body for Scotland's hydrogen sector. Hiflux UK is a member for 2026–27 and has its own member page on the Hydrogen Scotland website.",
    links: [
      { label: "Hydrogen Scotland member page", domain: "hydrogenscotland.com", href: "https://www.hydrogenscotland.com/hiflux/", primary: true, Icon: OpenInNewIcon },
      { label: "About Hydrogen Scotland", domain: "hydrogenscotland.com", href: "https://www.hydrogenscotland.com/", primary: false, Icon: PublicOutlinedIcon },
    ],
    site: { label: "hydrogenscotland.com", href: "https://www.hydrogenscotland.com/" },
  },
];

export default function MembershipsPage() {
  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff" }}>
      {/* Header on a light studio backdrop */}
      <Box component="section" sx={{ position: "relative", overflow: "hidden", bgcolor: "#F6F2EE" }}>
        <StudioBackdrop palette="blue" horizon={70} />
        <Box sx={{ position: "relative", maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 2.5, md: 3 }, pb: { xs: 6, md: 9 } }}>
          <PageBreadcrumbs tone="dark" items={[{ label: "Memberships" }]} />
          <Box sx={{ textAlign: "center", maxWidth: 780, mx: "auto", mt: 2 }}>
            <Typography sx={{ letterSpacing: "0.18em", fontSize: "0.72rem", fontWeight: 800, color: BLUE, textTransform: "uppercase !important" }}>Hydrogen industry</Typography>
            <Typography component="h1" sx={{ mt: 1, fontSize: { xs: "2.1rem", md: "3rem" }, fontWeight: 700, lineHeight: 1.08 }}>
              Our memberships
            </Typography>
            <Box aria-hidden sx={{ display: "flex", justifyContent: "center", gap: 0.75, mt: 2 }}>
              <Box sx={{ width: 56, height: 4, bgcolor: BLUE, borderRadius: "2px" }} />
              <Box sx={{ width: 14, height: 4, bgcolor: "#9CC9EA", borderRadius: "2px" }} />
            </Box>
            <Typography sx={{ mt: 2, color: "text.primary", opacity: 0.8, fontSize: { xs: "1rem", md: "1.1rem" }, lineHeight: 1.7, textTransform: "none" }}>
              Hiflux UK is a member of the Hydrogen Energy Association and Hydrogen Scotland, connecting us with the people and
              standards shaping hydrogen in the UK.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* One entry per membership: logo | details | links */}
      <Box component="section" sx={{ maxWidth: 1100, mx: "auto", px: { xs: 2, md: 4 }, mt: { xs: -3, md: -5 }, position: "relative", pb: { xs: 6, md: 9 } }}>
        <Box sx={{ bgcolor: "#fff", borderRadius: "4px", boxShadow: "0 12px 32px rgba(0,30,70,0.08)", border: `1px solid ${LINE}` }}>
          {MEMBERSHIPS.map((m, n) => (
            <Box
              key={m.id}
              id={m.id}
              sx={{
                scrollMarginTop: 120,
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "240px 1fr" },
                gap: { xs: 2.5, md: 5 },
                alignItems: "center",
                p: { xs: 3, md: 5 },
                borderTop: n === 0 ? "none" : `1px solid ${LINE}`,
              }}
            >
              {/* Logo */}
              <Box sx={{ height: { xs: 130, md: 150 }, border: `1px solid ${LINE}`, borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "#fff" }}>
                <Image src={m.logo} alt={m.name} width={240} height={m.logoHeight} style={{ height: m.logoHeight * 0.8, width: "auto", objectFit: "contain" }} />
              </Box>

              {/* Details */}
              <Box>
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.12em", color: BLUE, textTransform: "uppercase !important" }}>{m.period}</Typography>
                <Typography component="h2" sx={{ mt: 0.5, fontWeight: 700, fontSize: { xs: "1.5rem", md: "1.75rem" }, lineHeight: 1.2 }}>{m.name}</Typography>
                <Typography sx={{ mt: 1.25, color: "text.secondary", fontSize: "1rem", lineHeight: 1.7, maxWidth: 680 }}>{m.text}</Typography>
                <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", columnGap: 3.5, rowGap: 1.25 }}>
                  {m.links.map((l) => (
                    <Box
                      key={l.href}
                      component="a"
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, color: BLUE, fontWeight: 600, fontSize: "0.98rem", textDecoration: "none", borderBottom: "1px solid transparent", "&:hover": { borderBottomColor: BLUE }, "&:hover .go": { transform: "translateX(3px)" } }}
                    >
                      {l.label}
                      <ArrowForwardIcon className="go" sx={{ fontSize: 17, transition: "transform 0.2s ease" }} />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Welcomed by the HEA: their LinkedIn announcement, shown as a post card */}
      <Box component="section" sx={{ bgcolor: "#F3F2EF", py: { xs: 6, md: 8 }, mb: { xs: 0 } }}>
        <SectionTitle sub="The Hydrogen Energy Association announced Hiflux UK as its newest member on LinkedIn.">Welcomed by the HEA</SectionTitle>
        <Box component="article" sx={{ maxWidth: 620, mx: { xs: 2, sm: "auto" }, bgcolor: "#fff", borderRadius: "10px", border: "1px solid #E0DFDC", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", overflow: "hidden" }}>
          {/* Author */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, pt: 2 }}>
            <Box sx={{ width: 48, height: 48, borderRadius: "6px", border: "1px solid #E0DFDC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, bgcolor: "#fff" }}>
              <Image src={`${LOGOS}/hea-logo.png`} alt="" width={36} height={36} style={{ height: 36, width: "auto" }} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontWeight: 700, fontSize: "0.98rem", lineHeight: 1.25 }}>Hydrogen Energy Association</Typography>
              <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", lineHeight: 1.3 }}>Posted on LinkedIn</Typography>
            </Box>
          </Box>

          {/* Post text (summary in our words) */}
          <Box sx={{ px: 2, pt: 1.5, pb: 1.5 }}>
            <Typography sx={{ fontSize: "0.95rem", lineHeight: 1.6, color: "text.primary" }}>
              👋 Welcome to <Box component="span" sx={{ color: BLUE, fontWeight: 600 }}>Hiflux UK</Box>!
            </Typography>
            <Typography sx={{ mt: 1, fontSize: "0.95rem", lineHeight: 1.6, color: "text.primary" }}>
              The HEA welcomed Hiflux UK Ltd as a new member, highlighting its high-pressure valves, fittings and tubing for
              hydrogen refuelling stations, research facilities and test environments, and its role as the UK and EU
              authorised distributor for HIFLUX Co., Ltd.
            </Typography>
            <Typography className="no-caps" sx={{ mt: 1, fontSize: "0.92rem", color: BLUE, fontWeight: 600, textTransform: "none !important" }}>
              #Hydrogen #HydrogenEnergy #HydrogenInfrastructure #HEAMembers
            </Typography>
          </Box>

          {/* Post image: the HEA's own welcome graphic */}
          <Box component="a" href={HEA_POST} target="_blank" rel="noopener noreferrer" sx={{ display: "block", position: "relative", aspectRatio: "1102 / 1108", borderTop: "1px solid #E0DFDC", borderBottom: "1px solid #E0DFDC" }}>
            <Image src={HEA_WELCOME_IMG} alt="HEA graphic: Welcoming our newest member of HEA, Hiflux UK, with a quote from Hiflux UK" fill quality={90} sizes="(max-width: 700px) 100vw, 620px" style={{ objectFit: "cover" }} />
          </Box>

          {/* Footer */}
          <Box component="a" href={HEA_POST} target="_blank" rel="noopener noreferrer" sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, py: 1.5, color: BLUE, fontWeight: 700, fontSize: "0.95rem", textDecoration: "none", "&:hover": { bgcolor: "#F3F8FD" } }}>
            <OpenInNewIcon sx={{ fontSize: 18 }} />
            View the post on LinkedIn
          </Box>
        </Box>
      </Box>

      {/* Related */}
      <Box component="section" sx={{ bgcolor: "#F3F5F8", py: { xs: 6, md: 8 } }}>
        <SectionTitle sub="KS-certified manual valves for hydrogen refuelling stations, and HIFLUX parts rated up to 150,000 psi.">Hydrogen at Hiflux UK</SectionTitle>
        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1.5, px: 2 }}>
          <Link href="/products" style={{ textDecoration: "none" }}>
            <Box component="span" sx={solidButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              View products
            </Box>
          </Link>
          <Link href="/certifications" style={{ textDecoration: "none" }}>
            <Box component="span" sx={outlineButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              Our certifications
            </Box>
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
