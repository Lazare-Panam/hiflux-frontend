import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CelebrationOutlinedIcon from "@mui/icons-material/CelebrationOutlined";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { BLUE, BLUE_DARK, CONTENT_MAX, LINE, SectionTitle, sectionFont } from "../Common/ui";
import { HeaPostCard } from "@/app/memberships/MembershipDetail";
import { HEA_POST, MEMBERSHIPS } from "@/app/memberships/data";

// Homepage "Our memberships": the HEA and Hydrogen Scotland cards side by
// side, then the HEA's LinkedIn welcome post below. Each card opens
// its own membership page.

// High-resolution render of the HEA certificate PDF (already on the blob).
const HEA_CERT = "https://pblol2.blob.core.windows.net/hiflux/Homepage/hea-certificate.webp";

/**
 * Hydrogen Scotland does not issue a certificate, so this is our own
 * certificate-style member card. It only states what the Hydrogen Scotland
 * member page shows (no signature, not presented as issued by them). Sized in
 * container units so it scales with its frame.
 */
function ScotlandMemberCard({ logo }: { logo: string }) {
  const HS = "#2F6DB5";
  return (
    <Box sx={{ position: "absolute", inset: 0, px: "7cqw", py: "7cqh", display: "flex", flexDirection: "column" }}>
      <Box sx={{ position: "absolute", top: "6cqh", right: "5cqw", width: "20cqw", height: "15cqh" }}>
        <Image src={logo} alt="" fill sizes="160px" style={{ objectFit: "contain" }} />
      </Box>
      {/* logo-style slashes, bottom right */}
      <Box aria-hidden sx={{ position: "absolute", right: "-4cqw", bottom: "-6cqh", display: "flex", gap: "2.2cqw" }}>
        {[0.9, 0.55, 0.3].map((o, i) => (
          <Box key={i} sx={{ width: "6.5cqw", height: "40cqh", bgcolor: HS, opacity: o, transform: "skewX(-32deg)", borderRadius: "1cqw" }} />
        ))}
      </Box>
      <Typography sx={{ fontSize: "5.2cqw", lineHeight: 1.1, color: "#1f2328", mt: "6cqh" }}>Member 2026–2027</Typography>
      <Typography sx={{ fontSize: "2.3cqw", color: HS, mt: "1cqh" }}>Listed member</Typography>
      <Typography sx={{ fontSize: "7.4cqw", fontWeight: 700, lineHeight: 1.1, color: "#111", mt: "6cqh", textAlign: "center" }}>Hiflux UK</Typography>
      <Typography sx={{ fontSize: "2.3cqw", lineHeight: 1.4, color: "#333", mt: "3cqh", textAlign: "center", mx: "auto", maxWidth: "62cqw" }}>
        Member of Hydrogen Scotland, the membership body for Scotland&apos;s hydrogen sector.
      </Typography>
      <Typography className="no-caps" sx={{ mt: "auto", fontSize: "1.9cqw", color: HS, textTransform: "none !important" }}>hydrogenscotland.com/hiflux</Typography>
    </Box>
  );
}

export default function MembershipsBand() {
  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", py: { xs: 5, md: 10 } }}>
      <SectionTitle sub="Hiflux UK is a member of the UK Hydrogen Energy Association and Hydrogen Scotland for 2026–27.">Our memberships</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, display: "grid", gridTemplateColumns: "1fr 1fr", gap: { xs: 1.5, md: 3 }, alignItems: "stretch" }}>
        {MEMBERSHIPS.map((m) => {
                  return (
            <Link key={m.slug} href={`/memberships/${m.slug}`} style={{ textDecoration: "none", color: "inherit", display: "flex" }}>
              <Box sx={{ flex: 1, display: "flex", flexDirection: "column", bgcolor: "#fff", border: `1px solid ${LINE}`, borderRadius: { xs: "10px", md: "14px" }, overflow: "hidden", boxShadow: { xs: "0 6px 18px rgba(15,40,70,0.07)", md: "0 14px 36px rgba(15,40,70,0.08)" }, transition: "transform 0.3s ease, box-shadow 0.3s ease", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 24px 50px rgba(15,40,70,0.14)" }, "&:hover .go": { transform: "translateX(4px)" } }}>
                {/* Certificate panel: a light blue mat is the frame */}
                <Box sx={{ position: "relative", aspectRatio: "16 / 9", bgcolor: "#fff", border: { xs: "5px solid #E3EDF7", md: "10px solid #E3EDF7" }, boxShadow: "inset 0 0 0 1px rgba(0,83,155,0.12)", borderRadius: { xs: "10px 10px 0 0", md: "14px 14px 0 0" }, overflow: "hidden", containerType: "size" }}>
                  {m.slug === "hea" ? (
                    <Image src={HEA_CERT} alt="Hiflux UK Hydrogen Energy Association membership certificate 2026–2027" fill sizes="48vw" quality={90} style={{ objectFit: "cover" }} />
                  ) : (
                    <ScotlandMemberCard logo={m.logo} />
                  )}
                </Box>
                {/* Text */}
                <Box sx={{ p: { xs: 1.5, md: 3 }, minHeight: { md: 190 }, display: "flex", flexDirection: "column" }}>
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "0.98rem", md: "1.45rem" }, lineHeight: 1.2, color: BLUE_DARK }}>{m.name}</Typography>
                  {/* Phones: compact tiles, so the summary is left for the membership page */}
                  <Typography sx={{ display: { xs: "none", md: "block" }, mt: 1, color: "text.secondary", fontSize: "1rem", lineHeight: 1.6 }}>{m.summary}</Typography>
                  <Box sx={{ mt: "auto", pt: { xs: 1, md: 2 }, display: "inline-flex", alignItems: "center", gap: 0.75, color: BLUE, fontWeight: 700, fontSize: { xs: "0.85rem", md: "0.98rem" } }}>
                    <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>View our membership</Box>
                    <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>View</Box>
                    <ArrowForwardIcon className="go" sx={{ fontSize: 18, transition: "transform 0.2s ease" }} />
                  </Box>
                </Box>
              </Box>
            </Link>
          );
        })}

      </Box>

      {/* Welcomed by the HEA: their LinkedIn post */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, mt: { xs: 4, md: 5 } }}>
        <Box sx={{ position: "relative", overflow: "hidden", borderRadius: "14px", background: "linear-gradient(135deg, #E6F6F8 0%, #F2FAFC 45%, #EAF1FB 100%)", px: { xs: 2.25, md: 7 }, py: { xs: 3, md: 6 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" }, gap: { xs: 3, md: 7 }, alignItems: "center" }}>
          <Box aria-hidden sx={{ position: "absolute", width: 380, height: 380, borderRadius: "50%", right: -120, top: -140, background: "radial-gradient(circle, rgba(115,191,200,0.33) 0%, rgba(115,191,200,0) 70%)" }} />
          <Box aria-hidden sx={{ position: "absolute", width: 320, height: 320, borderRadius: "50%", left: -120, bottom: -150, background: "radial-gradient(circle, rgba(124,179,66,0.22) 0%, rgba(124,179,66,0) 70%)" }} />
          <Box sx={{ position: "relative" }}>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, bgcolor: "#27348B", color: "#fff", fontWeight: 700, fontSize: { xs: "0.78rem", md: "0.85rem" }, px: 1.75, py: 0.6, borderRadius: "999px", mb: { xs: 1.5, md: 2 } }}>
              <CelebrationOutlinedIcon sx={{ fontSize: 18 }} />
              Newest HEA member
            </Box>
            <Typography component="h3" sx={{ fontWeight: 800, fontSize: { xs: "1.6rem", md: "2.8rem" }, lineHeight: 1.08, color: "#27348B" }}>Welcomed by the HEA</Typography>
            <Typography sx={{ mt: { xs: 1.25, md: 2.5 }, color: "text.primary", opacity: 0.85, fontSize: { xs: "0.95rem", md: "1.15rem" }, lineHeight: { xs: 1.6, md: 1.75 }, maxWidth: 620 }}>
              The Hydrogen Energy Association announced Hiflux UK as its newest member on LinkedIn, highlighting our high-pressure
              valves, fittings and tubing for hydrogen refuelling stations, research facilities and test environments.
            </Typography>
            {/* Phones: the quote is already in the post image, so it is shown on desktop only */}
            <Box component="blockquote" sx={{ display: { xs: "none", md: "block" }, m: 0, mt: 3, pl: 2.5, borderLeft: "4px solid #73BFC8", maxWidth: 620 }}>
              <Typography sx={{ fontStyle: "italic", fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.65, color: "text.primary" }}>
                &ldquo;Hydrogen is one of the most demanding environments for high-pressure equipment, and we want to help build a reliable UK supply chain for it.&rdquo;
              </Typography>
              <Typography sx={{ mt: 0.75, fontWeight: 700, fontSize: "0.92rem", color: BLUE_DARK }}>Hiflux UK</Typography>
            </Box>
            <Box sx={{ mt: { xs: 2, md: 3.5 } }}>
              <Box component="a" href={HEA_POST} target="_blank" rel="noopener noreferrer" sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: { xs: 2.25, md: 3 }, py: { xs: 1.1, md: 1.35 }, fontSize: { xs: "0.92rem", md: "1rem" }, borderRadius: "999px", bgcolor: "#27348B", color: "#fff", fontWeight: 700, textDecoration: "none", transition: "filter 0.2s ease, transform 0.2s ease", "&:hover": { filter: "brightness(1.08)", transform: "translateY(-1px)" } }}>
                <LinkedInIcon sx={{ fontSize: 20 }} />
                View the post on LinkedIn
              </Box>
            </Box>
          </Box>
          <Box sx={{ position: "relative", justifySelf: { xs: "center", md: "end" }, width: "100%", maxWidth: { xs: 290, md: 460 } }}>
            <HeaPostCard shadow="0 26px 60px rgba(39,52,139,0.20), 0 6px 18px rgba(0,0,0,0.06)" />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
