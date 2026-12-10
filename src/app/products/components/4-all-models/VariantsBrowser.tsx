"use client";

/**
 * The "All models" page body: filters on the left, search and the models
 * table on the right. Receives the already-fetched models from the server
 * page, so the full table is in the first HTML; filtering then runs in the
 * browser. The filter rules are in browserLogic.ts (tested).
 *
 * A series with a single model has nothing to filter, search, sort or page
 * through, so it shows just that model, with its details open.
 */
import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import { useParams } from "next/navigation";
import type { ProductSeriesVariants } from "@/api/useProductVariants";
import { withSpecLabels } from "@/api/seriesCategoryFixes";
import VariantsSidebar from "./VariantsSidebar";
import VariantsTable from "./VariantsTable";
import VariantsActiveFilters from "./VariantsActiveFilters";
import VariantsHero from "./VariantsHero";
import ModelsToolbar from "./ModelsToolbar";
import { filterOptionsOf, filterVariants, specKeysOf, type ActiveFilters } from "./browserLogic";

export default function VariantsBrowser({ data: raw, category }: { data: ProductSeriesVariants; category?: string }) {
  const { category: id, series: productId } = useParams<{
    category: string;
    series: string;
  }>();
  // Display labels for API option names that mean nothing to a buyer (the ball valve's "Finish: 180").
  const data = useMemo(() => ({ ...raw, variants: raw.variants.map((v) => ({ ...v, specs: withSpecLabels(productId, v.specs) })) }), [raw, productId]);
  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});

  // useMemo: only work these out again when the data or the filters change.
  const allSpecKeys = useMemo(() => specKeysOf(data.variants), [data]);
  const filterOptions = useMemo(() => filterOptionsOf(data.variants, allSpecKeys), [data, allSpecKeys]);
  const filtered = useMemo(() => filterVariants(data.variants, query, activeFilters), [data, activeFilters, query]);
  const single = data.variants.length === 1;

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <VariantsHero id={id} productId={productId} category={category} name={data.name} count={filtered.length} />

      {/* Near full-width so wide spec tables have room */}
      <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 3, md: 4 } }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { md: "flex-start" },
            gap: 3,
          }}
        >
          {/* Sidebar stays in view while the table scrolls */}
          {!single && (
            <Box
              sx={{
                width: { md: 260 },
                flexShrink: 0,
                position: { md: "sticky" },
                top: 16,
                maxHeight: { md: "calc(100vh - 32px)" },
                overflowY: { md: "auto" },
              }}
            >
              <VariantsSidebar specKeys={allSpecKeys} filterOptions={filterOptions} activeFilters={activeFilters} setActiveFilters={setActiveFilters} />
            </Box>
          )}

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              bgcolor: "#fff",
              border: "1px solid rgba(15,40,70,0.08)",
              borderRadius: "12px",
              boxShadow: "0 1px 2px rgba(15,40,70,0.04), 0 12px 32px rgba(15,40,70,0.06)",
              overflow: "hidden",
            }}
          >
            <ModelsToolbar shown={filtered.length} total={data.variants.length} query={query} onQuery={setQuery} single={single} />

            <Box sx={{ px: 3, pt: 2, "&:empty": { display: "none" } }}>
              <VariantsActiveFilters activeFilters={activeFilters} setActiveFilters={setActiveFilters} />
            </Box>

            <VariantsTable variants={filtered} specKeys={allSpecKeys} thumbnailImage={data.thumbnailImage} productName={data.name} single={single} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
