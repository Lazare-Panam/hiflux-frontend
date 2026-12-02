import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import { sectionFont } from "@/app/Landing/ui";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import HydrogenNetwork from "../HydrogenNetwork";
import { AboutAndLinks, Benefits, OtherMembership, pillSx } from "../MembershipDetail";
import { bySlug } from "../data";

const TITLE = "Hydrogen Scotland member | Hiflux UK";
const DESCRIPTION = "Hiflux UK is a member of Hydrogen Scotland for 2026–27. See our member page on the Hydrogen Scotland website.";
const URL = "https://www.hiflux.uk.com/memberships/hydrogen-scotland";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: "website", siteName: "Hiflux UK", title: TITLE, description: DESCRIPTION, url: URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Laid out like Hydrogen Scotland's own site (deep blue hero, glowing network,
// stacked "Inform / Connect / Grow" words, rounded blue button), with Hiflux
// UK's content.
const HS_BLUE = "#2F6DB5";

export default function HydrogenScotlandPage() {
  const m = bySlug("hydrogen-scotland");
  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff" }}>
      {/* Hero */}
      <Box component="section" sx={{ position: "relative", overflow: "hidden", color: "#fff", background: "radial-gradient(ellipse 60% 80% at 78% 50%, #173A6B 0%, #0F1F3A 45%, #0B1424 100%)" }}>
        <Box sx={{ position: "relative", maxWidth: 1400, mx: "auto", px: { xs: 2, md: 6 }, pt: { xs: 3, md: 4 }, pb: { xs: 7, md: 10 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" }, gap: { xs: 4, md: 6 }, alignItems: "center", minHeight: { md: 620 } }}>
          <Box>
            <Box sx={{ mb: { xs: 3, md: 6 }, "& a, & li, & span": { color: "rgba(255,255,255,0.85) !important" } }}>
              <PageBreadcrumbs items={[{ label: "Hydrogen Scotland membership" }]} />
            </Box>
            <Typography component="h1" sx={{ fontSize: { xs: "2.5rem", md: "4.2rem" }, fontWeight: 600, lineHeight: 1.02, letterSpacing: "-0.02em", color: "inherit" }}>
              Supplying the hydrogen economy in Scotland
            </Typography>
            <Typography sx={{ mt: 2.5, fontSize: { xs: "1rem", md: "1.12rem" }, lineHeight: 1.6, color: "rgba(255,255,255,0.82)", maxWidth: 560 }}>
              Hiflux UK is a member of Hydrogen Scotland for 2026–27, the membership body for Scotland&apos;s hydrogen sector.
            </Typography>
            <Box sx={{ mt: { xs: 4, md: 7 }, display: "grid", gap: 0.25 }}>
              {["Inform", "Connect", "Supply"].map((w) => (
                <Typography key={w} sx={{ fontSize: { xs: "1.7rem", md: "2.4rem" }, fontWeight: 500, lineHeight: 1.15, color: "inherit" }}>{w}</Typography>
              ))}
            </Box>
            <Box sx={{ mt: 4 }}>
              <Box component="a" href={m.links[0].href} target="_blank" rel="noopener noreferrer" sx={{ ...pillSx(HS_BLUE), px: 4, py: 1.75, fontSize: "1.05rem" }}>
                View our member page
              </Box>
            </Box>
          </Box>
          <Box sx={{ height: { xs: 300, md: 520 } }}>
            <HydrogenNetwork dark />
          </Box>
        </Box>
      </Box>

      <AboutAndLinks m={m} accent={HS_BLUE} bg="#F5F8FC" />
      <Benefits ring={HS_BLUE} accent={HS_BLUE} />
      <OtherMembership m={m} accent={HS_BLUE} />
    </Box>
  );
}
