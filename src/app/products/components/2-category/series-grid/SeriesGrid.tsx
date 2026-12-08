"use client";

import { Box } from "@mui/material";
import type { ProductItem } from "@/api/useProductCatalog";
import type { SeriesSummary } from "@/app/products/data/seriesSummary";
import SeriesCard from "./SeriesCard";
import { toneAt3 } from "@/app/Common/ui";
import SwipeRail from "@/app/products/components/shared/SwipeRail";

export type GridCard = {
  key: string;
  product: ProductItem;
  summary?: SeriesSummary;
  /** The series page (model links are built from it). */
  href: string;
  /** Type filter group, e.g. "Safety Valve" (the series' tag). */
  type: string;
  /** Optional group within the type, e.g. "Relief Valve". */
  subgroup?: string;
  /** Configurator option picked when the card is opened (extra cards). */
  option?: { name: string; value: string };
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * The "Choose a series" grid: every series of the category, no filters. The
 * first card of each type carries the type's anchor (e.g. #safety-valve), so a
 * type spread over several series (menu, type list) lands on its cards.
 */
export default function SeriesGrid({
  cards,
  toned = false,
  wide = false,
}: {
  cards: GridCard[];
  /** Studio backdrops in varied tones on the photos. */
  toned?: boolean;
  /** Full homepage width: four cards per row on large screens. */
  wide?: boolean;
}) {
  const firstOfType = new Set(cards.map((c) => cards.find((x) => x.type === c.type)!.key));
  return (
    <SwipeRail
      sx={{
        mt: 4,
        display: "grid",
        gap: 3,
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", ...(wide ? { xl: "repeat(4, 1fr)" } : {}) },
      }}
    >
      {cards.map((c, i) => {
        const detailHref = c.option ? `${c.href}?${new URLSearchParams({ [`opt.${c.option.name}`]: c.option.value })}` : c.href;
        return (
          <Box key={c.key} id={firstOfType.has(c.key) ? slug(c.type) : undefined} sx={{ display: "flex", flexDirection: "column", scrollMarginTop: 140, "& > *": { flex: 1 } }}>
            <SeriesCard
              product={c.product}
              summary={c.summary}
              href={c.href}
              detailHref={detailHref}
              // A card holding only some of a series' models opens its configurator, which counts just those.
              allModelsHref={c.option ? detailHref : undefined}
              tone={toned ? toneAt3(i) : undefined}
            />
          </Box>
        );
      })}
    </SwipeRail>
  );
}
