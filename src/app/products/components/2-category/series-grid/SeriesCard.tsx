import { Box, Typography } from "@mui/material";
import Link from "next/link";
import type { ProductItem } from "@/api/useProductCatalog";
import { PRODUCT_STAGE } from "@/theme/brand";
import { StudioGroup, type StudioTone } from "@/app/Common/ui";
import type { SeriesSummary } from "@/app/products/data/seriesSummary";
import { viewModelsLabel } from "@/app/products/components/shared/modelCount";

// One series on a category page. No hooks, so it renders on the server
// (CatalogView) and inside the client-side pressure filter (SeriesGrid) alike.
export default function SeriesCard({
  product,
  summary,
  href,
  detailHref = href,
  allModelsHref = `${href}/variants`,
  tone,
}: {
  product: ProductItem;
  summary?: SeriesSummary;
  /** The series page; model links are built from it. */
  href: string;
  /** Where the image, title and "View details" go; may carry preselected options. */
  detailHref?: string;
  /** "View all N models" target; defaults to the series' models list. A card
   *  that shows only some of a series' models points to its configurator instead. */
  allModelsHref?: string;
  /** Studio backdrop (as on /products) instead of the plain light-blue stage. */
  tone?: StudioTone;
}) {
  const rows = summary?.rows ?? [];
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "#fff",
        border: "1px solid rgba(15,40,70,0.08)",
        borderRadius: "14px",
        overflow: "hidden",
        boxShadow: "0 1px 2px rgba(15,40,70,0.04)",
        transition: "box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease",
        "&:hover": { transform: "translateY(-4px)", borderColor: "rgba(0,114,188,0.35)", boxShadow: "0 18px 40px rgba(0,83,155,0.12)" },
        "&:hover .series-img": { transform: "scale(1.05)" },
      }}
    >
      <Link href={detailHref} aria-label={product.name} style={{ display: "block" }}>
      {tone !== undefined ? (
        <Box sx={{ position: "relative" }}>
          <StudioGroup srcs={[product.thumbnailImage]} tone={tone} height={210} sizes="(max-width: 600px) 90vw, 30vw" />
          {product.tag && (
            <Box component="span" sx={{ position: "absolute", top: 14, left: 14, px: 1.25, py: 0.4, borderRadius: "999px", bgcolor: "primary.main", color: "#fff", fontSize: "0.72rem", fontWeight: 700 }}>
              {product.tag}
            </Box>
          )}
        </Box>
      ) : (
        <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 210, p: 3, background: PRODUCT_STAGE }}>
          {product.tag && (
            <Box component="span" sx={{ position: "absolute", top: 14, left: 14, px: 1.25, py: 0.4, borderRadius: "999px", bgcolor: "primary.main", color: "#fff", fontSize: "0.72rem", fontWeight: 700 }}>
              {product.tag}
            </Box>
          )}
          <Box component="img" className="series-img" src={product.thumbnailImage} alt={product.name} sx={{ maxWidth: "80%", height: 160, objectFit: "contain", mixBlendMode: "multiply", transition: "transform 0.35s ease" }} />
        </Box>
      )}
      </Link>

      <Box sx={{ p: 2.75, pt: 2.25, display: "flex", flexDirection: "column", flex: 1, borderTop: "1px solid rgba(15,40,70,0.06)" }}>
        <Typography component="h3" sx={{ fontWeight: 800, fontSize: "1.08rem", lineHeight: 1.35, color: "text.primary", mb: 1.5, textTransform: "none" }}>
          <Link href={detailHref} style={{ color: "inherit", textDecoration: "none" }}>
            {product.name}
          </Link>
        </Typography>

        {rows.length > 0 ? (
          <Box component="dl" sx={{ m: 0, mb: 2 }}>
            {rows.map(([k, v]) => (
              <Box key={k} sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: 1, borderBottom: "1px solid rgba(15,40,70,0.08)" }}>
                <Typography component="dt" sx={{ color: "text.secondary", fontSize: "0.86rem", textTransform: "none", flexShrink: 0 }}>
                  {k}
                </Typography>
                <Typography component="dd" sx={{ m: 0, fontWeight: 700, fontSize: "0.86rem", textAlign: "right", color: "text.primary", textTransform: "none" }}>
                  {v}
                </Typography>
              </Box>
            ))}
          </Box>
        ) : (
          product.description && (
            <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", lineHeight: 1.7, mb: 2, textTransform: "none" }}>{product.description}</Typography>
          )
        )}

        {/* Models: a few part numbers, each a link to its model page */}
        {summary && summary.models > 0 && summary.sampleModels && (
          <Box sx={{ mb: 2.25 }}>
            <Typography sx={{ color: "text.secondary", fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase !important", mb: 1 }}>
              Models
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {summary.sampleModels.map((m) => (
                <Link key={m.id} href={`${href}/variants/${encodeURIComponent(m.id)}`} style={{ textDecoration: "none" }}>
                  <Box
                    component="span"
                    sx={{ display: "inline-block", px: 1, py: 0.4, borderRadius: "6px", bgcolor: "#f3f6fa", border: "1px solid rgba(15,40,70,0.08)", fontFamily: "monospace", fontSize: "0.78rem", fontWeight: 700, color: "text.primary", "&:hover": { borderColor: "primary.main", color: "primary.main" } }}
                  >
                    {m.sku}
                  </Box>
                </Link>
              ))}
              {summary.models > summary.sampleModels.length && (
                <Link href={allModelsHref} style={{ textDecoration: "none" }}>
                  <Box component="span" sx={{ display: "inline-block", px: 1, py: 0.4, fontSize: "0.78rem", fontWeight: 700, color: "primary.main", "&:hover": { textDecoration: "underline" } }}>
                    +{summary.models - summary.sampleModels.length} more
                  </Box>
                </Link>
              )}
            </Box>
          </Box>
        )}

        <Box sx={{ mt: "auto", display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Link href={detailHref} style={{ textDecoration: "none", flex: "1 1 120px" }}>
            <Box component="span" sx={{ display: "flex", justifyContent: "center", py: 1.1, borderRadius: "999px", border: "1.5px solid rgba(15,40,70,0.15)", color: "text.primary", fontWeight: 700, fontSize: "0.88rem", "&:hover": { borderColor: "primary.main", color: "primary.main" } }}>
              View details
            </Box>
          </Link>
          {summary && summary.models > 0 && (
            <Link href={allModelsHref} style={{ textDecoration: "none", flex: "1 1 150px" }}>
              <Box component="span" sx={{ display: "flex", justifyContent: "center", py: 1.1, borderRadius: "999px", bgcolor: "primary.main", color: "#fff", fontWeight: 700, fontSize: "0.88rem", "&:hover": { bgcolor: "primary.dark" } }}>
                {viewModelsLabel(summary.models)}
              </Box>
            </Link>
          )}
        </Box>
      </Box>
    </Box>
  );
}
