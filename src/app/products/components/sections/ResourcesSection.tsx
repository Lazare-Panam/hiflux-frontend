import Image from "next/image";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ManageSearchOutlinedIcon from "@mui/icons-material/ManageSearchOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import { BLUE, CONTENT_MAX, LINE, PANEL_BLUE, RADIUS, SectionTitle } from "@/app/Landing/ui";

const RESOURCES = [
  { title: "E-catalogue", text: "Specifications, pressure ratings and part numbers for the full HIFLUX range.", cta: "Download PDF", href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf", external: true, Icon: MenuBookOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/feature/product-display-wide.jpg", fit: "cover" },
  { title: "Product index", text: "Every HIFLUX model in one searchable list, by part number.", cta: "Search models", href: "/product-index", Icon: ManageSearchOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/feature/regulator-valve-group.jpg", fit: "cover" },
  { title: "Certifications", text: "ISO 9001, 14001 and 45001, and KS certification for hydrogen refuelling valves.", cta: "View certificates", href: "/certifications", Icon: VerifiedOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/ks-q-iso-9001-certificate.webp", fit: "cover", certs: ["https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/ks-i-iso-14001-certificate.webp", "https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/ks-q-iso-9001-certificate.webp", "https://pblol2.blob.core.windows.net/hiflux/Products/03-certificates/iso-45001-certificate.webp"] },
  { title: "Technical guides", text: "Guides on cone and thread fittings, check valves and regulators, plus company news.", cta: "Read the guides", href: "/news", Icon: SchoolOutlinedIcon, img: "https://pblol2.blob.core.windows.net/hiflux/hiflux-net/feature/pressure-gauge-closeup.jpg", fit: "cover" },
];

/** "Resources for engineers": catalogue, product index, certificates, guides (Swagelok-style). */
export default function ResourcesSection() {
  return (
    <>
      {/* Resources (Swagelok-style): everything an engineer needs besides the parts */}
      <Box component="section" sx={{ py: { xs: 6, md: 9 } }}>
        <SectionTitle>Resources for engineers</SectionTitle>
        <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" }, gap: { xs: 2, md: 2.5 } }}>
          {RESOURCES.map((r) => (
            <Box
              key={r.title}
              component="a"
              href={r.href}
              target={r.external ? "_blank" : undefined}
              rel={r.external ? "noopener noreferrer" : undefined}
              sx={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                border: `1px solid ${LINE}`,
                borderTop: `3px solid ${BLUE}`,
                borderRadius: RADIUS,
                textDecoration: "none",
                color: "text.primary",
                transition: "box-shadow 0.2s ease, background-color 0.2s ease",
                "&:hover": { bgcolor: PANEL_BLUE, boxShadow: "0 10px 24px rgba(0,83,155,0.1)" },
                "&:hover .go": { transform: "translateX(4px)" },
              }}
            >
              {r.certs ? (
                // The three ISO certificates, fanned out on a light panel
                <Box sx={{ position: "relative", height: 170, overflow: "hidden", bgcolor: "#e8eff7", borderBottom: `1px solid ${LINE}` }}>
                  {r.certs.map((c, i) => (
                    <Box key={c} sx={{ position: "absolute", top: 18, left: `calc(50% + ${(i - 1) * 62}px - 52px)`, width: 104, height: 145, transform: `rotate(${(i - 1) * 7}deg)`, zIndex: i === 1 ? 2 : 1, boxShadow: "0 6px 16px rgba(0,40,80,0.18)", bgcolor: "#fff" }}>
                      <Image src={c} alt="" fill quality={90} sizes="160px" style={{ objectFit: "cover", objectPosition: "top" }} />
                    </Box>
                  ))}
                </Box>
              ) : (
                <Box sx={{ position: "relative", height: 170, bgcolor: "#fff", borderBottom: `1px solid ${LINE}` }}>
                  <Image src={r.img} alt="" fill quality={90} sizes="(max-width: 600px) 100vw, 25vw" style={{ objectFit: r.fit as "cover" | "contain", padding: r.fit === "contain" ? 14 : 0 }} />
                </Box>
              )}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1, p: { xs: 2.5, md: 3 } }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <r.Icon sx={{ fontSize: 24, color: BLUE }} />
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.2rem", lineHeight: 1.2 }}>{r.title}</Typography>
                </Box>
                <Typography sx={{ color: "text.secondary", fontSize: "0.95rem", lineHeight: 1.55, flex: 1 }}>{r.text}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: BLUE, fontWeight: 600, fontSize: "0.95rem" }}>
                  {r.cta}
                  <ArrowForwardIcon className="go" sx={{ fontSize: 18, transition: "transform 0.2s ease" }} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

    </>
  );
}
