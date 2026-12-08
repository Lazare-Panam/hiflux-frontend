"use client";

/**
 * A series page with a configurator (/products/<family>/<series>): photo,
 * title, option buttons that build a part number, price and add to cart.
 *
 * This file holds the state (what is chosen, what loaded) and puts the
 * pieces in order. The pieces are in ./configurator, and the rules (pure
 * functions, tested) are in ./configurator/configuratorLogic.ts.
 */
import { Suspense, useCallback, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import {
  useSeriesCategoryByName,
  useSeriesConfigurator,
  SERIES_BRIDGE,
  type ConfiguratorState,
  type SeriesCategory,
} from "@/api/useSeriesCatalog";
import { useCartStore } from "@/store/useCartStore";
import { categorySlug } from "@/api/catalogSlug";
import { seriesHeading } from "./seriesSeo";
import { seriesPhoto } from "../../../data/seriesPhotos";
import { CATEGORIES } from "../../../data/categories";
import { BRAND, MAXW } from "./styles";
import {
  CONFIGURE_NOUN,
  choicesFromQuery,
  specStats,
  technicalAttributes,
  toggleChoice,
  type Selection,
} from "./configuratorLogic";
import UrlSelection from "./UrlSelection";
import { LoadingState, Message } from "./LoadingState";
import Breadcrumb from "./Breadcrumb";
import ZoomImage from "./ZoomImage";
import ZoomDialog from "./ZoomDialog";
import TrustTiles from "./TrustTiles";
import OverviewAndFeatures from "./OverviewAndFeatures";
import SpecStrip from "./SpecStrip";
import OptionPicker from "./OptionPicker";
import ResultPanel from "./ResultPanel";
import DocLinks from "./DocLinks";
import TechnicalAttributes from "./TechnicalAttributes";

export default function SeriesConfigurator({
  seriesId,
  initialCategory = null,
  initialConfig = null,
}: {
  seriesId: string;
  // Fetched on the server so the first HTML already holds the specs and options.
  initialCategory?: SeriesCategory | null;
  initialConfig?: ConfiguratorState | null;
}) {
  const bridge = SERIES_BRIDGE[seriesId];

  // Resolve the SQL category by its stable name; its id is whatever the DB assigned.
  // The server already sent the category, so it is only fetched when it didn't.
  const { data: fetchedCategory, isLoading: catFetching } = useSeriesCategoryByName(
    initialCategory ? "" : (bridge?.name ?? ""),
  );
  const category = initialCategory ?? fetchedCategory;
  const catLoading = !initialCategory && catFetching;
  const resolvedId = category ? String(category.categoryId) : "";
  const addItem = useCartStore((s) => s.addItem);

  // A link can open the series with options already chosen, keyed by option name,
  // e.g. /products/<family>/spc-ctrl-75k?opt.Valve+Type=Bleed+Valve (used by the cutaways on /products).
  // The query is read in the browser only (UrlSelection, under Suspense) so the
  // page stays statically rendered with its full HTML; the configurator waits for it.
  // It is read again whenever the query changes, e.g. a menu link to this same
  // series with a different option: Next.js keeps this component mounted then,
  // so the new link's choice must replace the old one.
  const [selection, setSelection] = useState<Selection>({});
  const [urlRead, setUrlRead] = useState(false);
  const urlReadOnce = useRef(false);
  const readUrl = useCallback((qs: string) => {
    const picked = choicesFromQuery(qs);
    setSelection((prev) => (Object.keys(picked).length || urlReadOnce.current ? picked : prev));
    urlReadOnce.current = true;
    setUrlRead(true);
  }, []);
  const categoryId = urlRead ? resolvedId : "";
  const [zoomOpen, setZoomOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const { data: fetchedConfig, isLoading: cfgFetching, isFetching } = useSeriesConfigurator(
    categoryId,
    selection,
  );
  // The server's default configuration shows until (or unless) the browser has
  // its own answer, so the first HTML holds the full page, not a spinner.
  const config = fetchedConfig ?? initialConfig ?? undefined;
  const cfgLoading = !config && (cfgFetching || !urlRead);

  const toggle = (optionName: string, value: string) => setSelection((prev) => toggleChoice(prev, optionName, value));

  if (!bridge) return <Message>Series not found.</Message>;
  if (catLoading || cfgLoading) return <LoadingState seriesId={seriesId} />;
  if (!category) return <Message>This series isn’t available yet.</Message>;
  if (!config) return <Message>Failed to load this series.</Message>;

  const name = category.name ?? `Series ${seriesId}`;
  const options = config.options;
  const resolved = config.resolved;
  const resolvedSku = resolved?.partNumber ?? null;
  // Our own sharper photo where the API's is a small one (data/seriesPhotos).
  const image = seriesPhoto(seriesId, selection) || resolved?.imageUrl || config.imageUrl || undefined;
  const imageAlt = resolvedSku ? `${name} — ${resolvedSku}` : name;
  const catalogId = categorySlug(bridge.catalog);
  const familyLabel = CATEGORIES.find((c) => c.id === catalogId)?.label ?? "High Pressure Products";
  const variantsHref = `/products/${categorySlug(bridge.catalog)}/${seriesId}/variants`;

  const onAddToCart = () => {
    if (!resolved || resolved.price == null) return;
    addItem({
      productId: seriesId,
      sku: resolved.partNumber,
      name: `${name} — ${resolved.partNumber}`,
      thumbnailImage: image ?? "",
      price: resolved.price,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <Box sx={{ bgcolor: "#fff", minHeight: "100vh" }}>
      <Suspense fallback={null}>
        <UrlSelection onChange={readUrl} />
      </Suspense>
      <Breadcrumb name={name} />

      {/* Product: gallery + details/configurator */}
      <Box sx={{ maxWidth: MAXW, mx: "auto", px: { xs: 3, md: 6 }, pt: { xs: 3, md: 5 }, pb: { xs: 6, md: 9 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1fr)" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
          {/* Left: photo, trust tiles, overview + features */}
          <Box>
            {image && <ZoomImage src={image} alt={imageAlt} onOpen={() => setZoomOpen(true)} />}
            <TrustTiles />
            <OverviewAndFeatures category={category} />
          </Box>

          {/* Right: title, key specs, configurator, result */}
          <Box>
            <Typography sx={{ color: BRAND, letterSpacing: "0.16em", fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", mb: 1 }}>
              Hiflux {familyLabel}
            </Typography>
            <Typography component="h1" sx={{ fontSize: { xs: "2.3rem", md: "3.2rem" }, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.03em" }}>
              {seriesHeading(seriesId) ?? name}
            </Typography>
            {category.design && (
              <Typography sx={{ color: "text.secondary", fontSize: "1.05rem", mt: 1.25, lineHeight: 1.55 }}>{category.design}</Typography>
            )}

            <SpecStrip stats={specStats(category, options)} />

            <Box sx={{ mt: 4.5 }}>
              <OptionPicker noun={CONFIGURE_NOUN[catalogId] ?? "product"} options={options} selection={selection} onToggle={toggle} />
              <ResultPanel
                config={config}
                loading={isFetching}
                selectedCount={Object.keys(selection).length}
                justAdded={justAdded}
                onAddToCart={onAddToCart}
                variantsHref={variantsHref}
              />
              <DocLinks category={category} />
            </Box>
          </Box>
        </Box>
      </Box>

      <TechnicalAttributes rows={technicalAttributes(category, options)} />

      <ZoomDialog open={zoomOpen} onClose={() => setZoomOpen(false)} image={image} alt={imageAlt} />
    </Box>
  );
}
