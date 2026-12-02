import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { BLUE, LINE } from "@/app/Landing/ui";
import { HEA_POST, HEA_WELCOME_IMG, LOGOS, MEMBERSHIPS, type Membership } from "./data";

// Shared building blocks for the two membership pages.

export const pillSx = (bg: string, fg = "#fff") =>
  ({
    display: "inline-flex",
    alignItems: "center",
    gap: 1,
    px: 3,
    py: 1.35,
    borderRadius: "999px",
    bgcolor: bg,
    color: fg,
    fontWeight: 700,
    fontSize: "1rem",
    textDecoration: "none",
    transition: "filter 0.2s ease, transform 0.2s ease",
    "&:hover": { filter: "brightness(1.08)", transform: "translateY(-1px)" },
  }) as const;

const BENEFITS = [
  { Icon: HubOutlinedIcon, title: "Connected to the sector", text: "Part of the UK hydrogen community through the HEA and Hydrogen Scotland." },
  { Icon: LocalGasStationOutlinedIcon, title: "Hydrogen refuelling valves", text: "HIFLUX manual valves for hydrogen refuelling stations carry KS certification to KS B ISO 19880-3." },
  { Icon: SpeedOutlinedIcon, title: "Rated for high pressure", text: "Valves, fittings and tubing rated up to 150,000 psi depending on the series." },
  { Icon: SupportAgentOutlinedIcon, title: "UK and EU support", text: "Authorised UK and EU distributor for HIFLUX Co., Ltd, with help on series, pressure class and documents." },
];

/** Centred heading + intro + a row of round-icon benefits (HEA "Benefits of Membership" style). */
export function Benefits({ ring = "#1F2A44", accent = BLUE }: { ring?: string; accent?: string }) {
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 10 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ textAlign: "center", maxWidth: 760, mx: "auto" }}>
        <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "2rem", md: "2.7rem" }, lineHeight: 1.15 }}>What our membership means for you</Typography>
        <Typography sx={{ mt: 2, color: "text.secondary", fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.7 }}>
          Buying from Hiflux UK means working with a supplier that is part of the UK hydrogen community, with HIFLUX parts built for
          hydrogen and high-pressure service.
        </Typography>
      </Box>
      <Box sx={{ maxWidth: 1200, mx: "auto", mt: { xs: 5, md: 7 }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 4, md: 4 } }}>
        {BENEFITS.map((b) => (
          <Box key={b.title} sx={{ textAlign: "center" }}>
            <Box sx={{ width: 108, height: 108, mx: "auto", borderRadius: "50%", border: `3px solid ${ring}`, display: "flex", alignItems: "center", justifyContent: "center", color: accent }}>
              <b.Icon sx={{ fontSize: 48 }} />
            </Box>
            <Typography component="h3" sx={{ mt: 2.5, fontWeight: 700, fontSize: "1.2rem" }}>{b.title}</Typography>
            <Typography sx={{ mt: 1, color: "text.secondary", fontSize: "0.98rem", lineHeight: 1.6, maxWidth: 280, mx: "auto" }}>{b.text}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/** About text with a links panel. */
export function AboutAndLinks({ m, accent = BLUE, bg = "#fff" }: { m: Membership; accent?: string; bg?: string }) {
  return (
    <Box component="section" sx={{ bgcolor: bg }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 6, md: 9 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.8rem", md: "2.4rem" }, lineHeight: 1.15 }}>About our membership</Typography>
          <Typography sx={{ mt: 2, color: "text.secondary", fontSize: "1.08rem", lineHeight: 1.8 }}>{m.about}</Typography>
        </Box>
        <Box sx={{ bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: "8px", boxShadow: "0 12px 32px rgba(0,30,70,0.07)", overflow: "hidden" }}>
          {m.links.map((l, n) => (
            <Box
              key={l.href}
              component="a"
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2.5, py: 2, borderTop: n ? `1px solid ${LINE}` : "none", textDecoration: "none", color: "text.primary", "&:hover": { bgcolor: "#F5F8FB" }, "&:hover .go": { transform: "translateX(3px)" } }}
            >
              <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: "50%", bgcolor: accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <l.Icon sx={{ fontSize: 20 }} />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>{l.label}</Typography>
                <Typography className="no-caps" sx={{ fontSize: "0.82rem", color: "text.secondary", textTransform: "none !important" }}>{l.domain}</Typography>
              </Box>
              <ArrowForwardIcon className="go" sx={{ fontSize: 19, color: accent, transition: "transform 0.2s ease" }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

/** Card linking to the other membership page, plus products / quote. */
export function OtherMembership({ m, accent = BLUE }: { m: Membership; accent?: string }) {
  const other = MEMBERSHIPS.find((x) => x.slug !== m.slug)!;
  return (
    <Box component="section" sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 6, md: 8 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" }, gap: 2.5 }}>
      <Link href={`/memberships/${other.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
        <Box sx={{ height: "100%", display: "flex", alignItems: "center", gap: { xs: 2, md: 3 }, p: { xs: 2.5, md: 3.5 }, border: `1px solid ${LINE}`, borderRadius: "8px", transition: "box-shadow 0.2s ease", "&:hover": { boxShadow: "0 12px 30px rgba(0,30,70,0.10)" }, "&:hover .go": { transform: "translateX(4px)" } }}>
          <Box sx={{ width: 120, height: 80, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Image src={other.logo} alt={other.name} width={120} height={other.logoHeight} style={{ height: other.logoHeight * 0.65, width: "auto", objectFit: "contain" }} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, color: accent }}>Our other membership</Typography>
            <Typography sx={{ mt: 0.25, fontWeight: 700, fontSize: { xs: "1.25rem", md: "1.5rem" } }}>{other.name}</Typography>
          </Box>
          <ArrowForwardIcon className="go" sx={{ fontSize: 26, color: accent, transition: "transform 0.2s ease" }} />
        </Box>
      </Link>
      <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 1.5, p: { xs: 2.5, md: 3.5 }, bgcolor: "#F3F5F8", borderRadius: "8px" }}>
        <Typography sx={{ fontWeight: 700, fontSize: "1.2rem" }}>Looking for hydrogen parts?</Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25 }}>
          <Link href="/products" style={{ textDecoration: "none" }}><Box component="span" sx={pillSx(accent)}>View products</Box></Link>
          <Link href="/contact" style={{ textDecoration: "none" }}><Box component="span" sx={{ ...pillSx("#fff", accent), border: `2px solid ${accent}` }}>Request a quote</Box></Link>
        </Box>
      </Box>
    </Box>
  );
}

/** The HEA's LinkedIn welcome post, drawn as a post card (used on the HEA page and the homepage). */
export function HeaPostCard({ shadow = "0 30px 70px rgba(39,52,139,0.22), 0 6px 18px rgba(0,0,0,0.06)" }: { shadow?: string }) {
  return (
    <Box component="article" sx={{ bgcolor: "#fff", borderRadius: "14px", border: "1px solid #E0DFDC", boxShadow: shadow, overflow: "hidden", width: "100%", transition: "transform 0.3s ease", "&:hover": { transform: "translateY(-4px)" } }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, pt: 2 }}>
        <Box sx={{ width: 48, height: 48, borderRadius: "6px", border: "1px solid #E0DFDC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Image src={`${LOGOS}/hea-logo.png`} alt="" width={36} height={36} style={{ height: 36, width: "auto" }} />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: "0.98rem", lineHeight: 1.25 }}>Hydrogen Energy Association</Typography>
          <Typography sx={{ fontSize: "0.8rem", color: "text.secondary" }}>Posted on LinkedIn</Typography>
        </Box>
        <Box component="a" href={HEA_POST} target="_blank" rel="noopener noreferrer" aria-label="Open the post on LinkedIn" sx={{ ml: "auto", alignSelf: "flex-start", display: "flex", color: "#0A66C2", transition: "transform 0.2s ease", "&:hover": { transform: "scale(1.08)" } }}>
          <LinkedInIcon sx={{ fontSize: 34 }} />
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
      <Box component="a" href={HEA_POST} target="_blank" rel="noopener noreferrer" aria-label="Open the HEA welcome post on LinkedIn" sx={{ display: "block", position: "relative", aspectRatio: "1102 / 1108", borderTop: "1px solid #E0DFDC" }}>
        <Image src={HEA_WELCOME_IMG} alt="HEA graphic: Welcoming our newest member of HEA, Hiflux UK, with a quote from Hiflux UK" fill quality={90} sizes="(max-width: 600px) 100vw, 520px" style={{ objectFit: "cover" }} />
      </Box>
    </Box>
  );
}
