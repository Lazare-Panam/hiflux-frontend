"use client";

/**
 * /shop: industrial-store layout (search, category sidebar, sort, uniform
 * product grid or list with quantity), in the style of RS / McMaster-type
 * shops.
 *
 * The filtering logic is in components/useShopFilters.ts; each part of the
 * page is its own file in components/.
 */
import { Box, Typography, Button } from "@mui/material";
import { BLUE } from "@/theme/brand";
import { LINE, type ShopItem } from "./components/shopData";
import { useShopFilters } from "./components/useShopFilters";
import ShopHeader from "./components/ShopHeader";
import ShopSidebar from "./components/ShopSidebar";
import CategoryChips from "./components/CategoryChips";
import ResultsToolbar from "./components/ResultsToolbar";
import NoResults from "./components/NoResults";
import GridCard from "./components/GridCard";
import ListRow from "./components/ListRow";
import CantFindPart from "./components/CantFindPart";

export type { ShopItem };

export default function ShopClient({ items: all }: { items: ShopItem[] }) {
  const {
    cat, series, query, sort, view, pricedOnly,
    cats, seriesList, items, visible, catLabel, seriesLabel,
    pickCat, pickSeries, changeQuery, changePricedOnly, showMore, setSort, setView,
  } = useShopFilters(all);

  return (
    <Box sx={{ bgcolor: "#f5f7fa", minHeight: "100vh", "& .MuiTypography-root": { textTransform: "none" } }}>
      <ShopHeader total={all.length} query={query} onQueryChange={changeQuery} />

      <Box sx={{ maxWidth: 1320, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 2.5, md: 4 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "250px 1fr" }, gap: { xs: 2, md: 3.5 }, alignItems: "start" }}>
        <ShopSidebar total={all.length} cats={cats} seriesList={seriesList} cat={cat} series={series} pickCat={pickCat} pickSeries={pickSeries} />

        {/* Results */}
        <Box sx={{ minWidth: 0 }}>
          {/* Phone: category chips */}
          <CategoryChips cats={cats} cat={cat} pickCat={pickCat} />

          <ResultsToolbar
            count={items.length}
            catLabel={catLabel}
            seriesLabel={seriesLabel}
            pricedOnly={pricedOnly}
            onPricedOnlyChange={changePricedOnly}
            sort={sort}
            onSortChange={setSort}
            view={view}
            onViewChange={setView}
          />

          {items.length === 0 ? (
            <NoResults query={query} />
          ) : view === "grid" ? (
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" }, gap: { xs: 1.25, md: 2 } }}>
              {visible.map((it) => (
                <GridCard key={it.id} item={it} />
              ))}
            </Box>
          ) : (
            <Box sx={{ border: `1px solid ${LINE}`, borderRadius: "10px", overflow: "hidden" }}>
              {visible.map((it) => (
                <ListRow key={it.id} item={it} />
              ))}
            </Box>
          )}

          {items.length > visible.length && (
            <Box sx={{ mt: 3, textAlign: "center" }}>
              <Typography sx={{ mb: 1.25, fontSize: "0.85rem", color: "text.secondary" }}>
                Showing {visible.length} of {items.length.toLocaleString("en-GB")}
              </Typography>
              <Button variant="outlined" onClick={showMore} sx={{ textTransform: "none", fontWeight: 700, borderRadius: "8px", px: 4, borderColor: LINE, color: "text.primary", "&:hover": { borderColor: BLUE, color: BLUE } }}>
                Show more parts
              </Button>
            </Box>
          )}

          <CantFindPart />
        </Box>
      </Box>
    </Box>
  );
}
