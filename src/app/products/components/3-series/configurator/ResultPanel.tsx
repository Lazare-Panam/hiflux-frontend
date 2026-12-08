"use client";

import NextLink from "next/link";
import { Box, Button, Skeleton, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import type { ConfiguratorState } from "@/api/useSeriesCatalog";
import { BRAND } from "./styles";
import { viewModelsLabel } from "@/app/products/components/shared/modelCount";

/**
 * The light-blue box under the options: the finished part number and price
 * (or how many models still match), plus "Add to cart" and "View all models".
 */
export default function ResultPanel({
  config,
  loading,
  selectedCount,
  justAdded,
  onAddToCart,
  variantsHref,
}: {
  config: ConfiguratorState;
  loading: boolean;
  selectedCount: number;
  justAdded: boolean;
  onAddToCart: () => void;
  variantsHref: string;
}) {
  const resolved = config.resolved;
  return (
    <Box sx={{ mt: 1, p: { xs: 2.5, md: 3 }, borderRadius: "20px", bgcolor: "#F3F8FC" }}>
      {loading ? (
        <Box>
          <Skeleton animation="wave" variant="text" width={110} height={14} />
          <Skeleton animation="wave" variant="text" width={220} sx={{ fontSize: "1.4rem" }} />
          <Skeleton animation="wave" variant="rounded" height={48} sx={{ mt: 1.5 }} />
        </Box>
      ) : (
        <>
          <Typography sx={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "text.secondary", mb: 0.5 }}>
            {resolved ? "Your part number" : "Matching models"}
          </Typography>
          {resolved ? (
            <>
              <Typography sx={{ fontFamily: "monospace", fontSize: { xs: "1.2rem", md: "1.45rem" }, fontWeight: 700, wordBreak: "break-all" }}>{resolved.partNumber}</Typography>
              <Typography sx={{ color: "text.secondary", fontSize: "0.82rem", mt: 0.5 }}>{resolved.specs.map((sp) => sp.value).join(" · ")}</Typography>
              <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", mt: 1.5 }}>
                {resolved.price != null ? `£${resolved.price.toFixed(2)}` : <Box component="span" sx={{ fontSize: "0.9rem", fontWeight: 500, color: "text.secondary" }}>Price on request</Box>}
              </Typography>
            </>
          ) : (
            <Typography sx={{ fontSize: "1.45rem", fontWeight: 800 }}>
              {config.matchCount}
              <Box component="span" sx={{ fontSize: "0.9rem", fontWeight: 500, color: "text.secondary", ml: 1 }}>
                {selectedCount === 0 ? "options — choose above to build a part number" : "models match — keep choosing"}
              </Box>
            </Typography>
          )}
        </>
      )}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25, mt: 2.5 }}>
        <Button
          onClick={onAddToCart}
          disabled={!resolved || resolved.price == null}
          variant="contained"
          disableElevation
          startIcon={justAdded ? <CheckIcon /> : <ShoppingCartIcon />}
          sx={{ textTransform: "none", fontWeight: 800, borderRadius: "999px", bgcolor: justAdded ? "#2e7d32" : BRAND, py: 1.4, "&:hover": { bgcolor: justAdded ? "#2e7d32" : "#005a94" } }}
        >
          {justAdded ? "Added to cart" : "Add to cart"}
        </Button>
        <Button
          component={NextLink}
          href={variantsHref}
          variant="outlined"
          endIcon={<ArrowForwardIcon />}
          sx={{ textTransform: "none", fontWeight: 700, borderRadius: "999px", py: 1.4, borderColor: "rgba(0,0,0,0.2)", color: "text.primary", bgcolor: "#fff", "&:hover": { borderColor: BRAND, bgcolor: "#fff" } }}
        >
          {viewModelsLabel(config.totalCount)}
        </Button>
      </Box>
    </Box>
  );
}
