import Link from "next/link";
import { Box, Container, Typography } from "@mui/material";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import type { ProductItem } from "@/api/useProductCatalog";
import { BLUE_BG } from "@/theme/brand";
import HeroTile from "./HeroTile";

/** Hero: title, figures and buttons on the left; up to three series tiles on the right. */
export default function CatalogHero({
  id,
  crumb,
  overline,
  title,
  subtitle,
  stats,
  tiles,
}: {
  id: string;
  crumb: string;
  overline?: string;
  title: string;
  subtitle?: string;
  stats: { value: string; label: string }[];
  tiles: ProductItem[];
}) {
  return (
    <Box
      component="section"
      sx={{
        color: "#fff",
        py: { xs: 5, md: 7 },
        // Category banner photo under a blue tint (as before the redesign).
        // HIFLUX valves-and-fittings rig (hiflux.net's product banner), sharp at
        // full width. The category bannerImage is a small product cut-out that
        // blurred when stretched across the hero.
        background: `linear-gradient(rgba(0,58,110,0.72), rgba(0,45,84,0.86)), url("https://pblol2.blob.core.windows.net/hiflux/Products/products-hero.jpg") center / cover, ${BLUE_BG}`,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gap: { xs: 4, md: 6 },
            alignItems: "center",
            gridTemplateColumns: { xs: "1fr", md: "1.05fr 1fr" },
          }}
        >
          <Box>
            <PageBreadcrumbs schema={false} items={[{ label: "Products", href: "/products" }, { label: crumb }]} />
            <Typography
              sx={{ color: "rgba(255,255,255,0.75)", letterSpacing: "0.2em", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase !important", mb: 1 }}
            >
              {overline ?? "HIFLUX high-pressure range"}
            </Typography>
            <Typography
              variant="h1"
              sx={{ fontSize: { xs: "2rem", md: "2.9rem" }, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", textTransform: "none", maxWidth: 640 }}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography sx={{ mt: 2, color: "rgba(255,255,255,0.82)", fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.7, maxWidth: 560, textTransform: "none" }}>
                {subtitle}
              </Typography>
            )}

            {stats.length > 1 && (
              <Box sx={{ display: "flex", flexWrap: "wrap", mt: 3.5, rowGap: 2 }}>
                {stats.map((st, i) => (
                  <Box
                    key={st.label}
                    sx={{ pr: { xs: 2.5, md: 3.5 }, mr: { xs: 2.5, md: 3.5 }, borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.25)" : 0 }}
                  >
                    <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.3rem", md: "1.55rem" }, lineHeight: 1.2, textTransform: "none" }}>{st.value}</Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem", textTransform: "none" }}>{st.label}</Typography>
                  </Box>
                ))}
              </Box>
            )}

            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 4 }}>
              <Link href="#products" style={{ textDecoration: "none" }}>
                <Box
                  component="span"
                  sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 3, py: 1.4, borderRadius: "999px", bgcolor: "#fff", color: "#00539B", fontWeight: 700, fontSize: "0.95rem", "&:hover": { bgcolor: "rgba(255,255,255,0.9)" } }}
                >
                  Choose a series ↓
                </Box>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Box
                  component="span"
                  sx={{ display: "inline-flex", alignItems: "center", px: 3, py: 1.4, borderRadius: "999px", border: "1.5px solid rgba(255,255,255,0.7)", color: "#fff", fontWeight: 700, fontSize: "0.95rem", "&:hover": { bgcolor: "rgba(255,255,255,0.1)", borderColor: "#fff" } }}
                >
                  Request a Quote
                </Box>
              </Link>
            </Box>
          </Box>

          {/* Series tiles: first series large, next two stacked */}
          {tiles.length > 0 && (
            <Box
              sx={{
                display: { xs: "none", md: "grid" },
                gap: 2,
                gridTemplateColumns: tiles.length > 1 ? "1fr 1fr" : "1fr",
                gridTemplateRows: "1fr 1fr",
                height: 400,
              }}
            >
              {tiles.map((t, i) => (
                <HeroTile key={t.id} product={t} href={`/products/${id}/${t.id}`} big={i === 0} />
              ))}
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}
