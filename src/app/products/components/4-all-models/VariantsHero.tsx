import { Box, Typography } from "@mui/material";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { BLUE_BG } from "@/theme/brand";
import { modelsWord } from "@/app/products/components/shared/modelCount";

/** Blue band at the top: breadcrumb, category, series name (H1) and model count. */
export default function VariantsHero({
  id,
  productId,
  category,
  name,
  count,
}: {
  id: string;
  productId: string;
  category?: string;
  name: string;
  count: number;
}) {
  return (
    <Box sx={{ background: BLUE_BG, px: { xs: 3, md: 8 }, py: { xs: 4, md: 5 } }}>
      <Box sx={{ maxWidth: "1280px", mx: "auto" }}>
        <PageBreadcrumbs
          items={[
            { label: "Products", href: "/products" },
            ...(category ? [{ label: category, href: `/products/${id}` }] : []),
            { label: name, href: `/products/${id}/${productId}` },
            { label: "All Models" },
          ]}
        />
        {category && (
          <Typography
            sx={{
              color: "rgba(255,255,255,0.75)",
              letterSpacing: "0.2em",
              fontSize: "0.72rem",
              fontWeight: 700,
              textTransform: "uppercase",
              mb: 1,
            }}
          >
            {category}
          </Typography>
        )}
        <Typography
          component="h1"
          sx={{
            color: "#fff",
            fontSize: { xs: "1.8rem", md: "2.6rem" },
            fontWeight: 800,
            lineHeight: 1.1,
          }}
        >
          {name}
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.75)", fontSize: "0.85rem", mt: 1 }}>
          {count} {modelsWord(count)} available
        </Typography>
      </Box>
    </Box>
  );
}
