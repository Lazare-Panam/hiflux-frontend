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
import { BRAND, LINE } from "./styles";
import Wide from "@/app/products/components/shared/Wide";
import {
  CONFIGURE_NOUN,
  choicesFromQuery,
  quoteHref,
  shownSelection,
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
import SpecStrip from "./SpecStrip";
import OptionPicker from "./OptionPicker";
import ResultPanel from "./ResultPanel";
import DocLinks from "./DocLinks";
import SeriesDetails from "../details/SeriesDetails";
import { seriesDetailsFor } from "@/app/products/data/seriesDetails";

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
  // A card further down ("Configure This Type") picks its value and brings the configurator into view.
  const selectOption = (optionName: string, value: string) => setSelection((prev) => ({ ...prev, [optionName]: value }));
  const scrollToConfigure = () => document.getElementById("configure")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const pickFromDetails = (optionName: string, value: string) => {
    selectOption(optionName, value);
    scrollToConfigure();
  };
  // A row in the Dimensions table picks that exact model.
  const pickModel = (choices: Selection) => {
    setSelection(choices);
    scrollToConfigure();
  };

  if (!bridge) return <Message>Series not found.</Message>;
  if (catLoading || cfgLoading) return <LoadingState seriesId={seriesId} />;
  if (!category) return <Message>This series isn’t available yet.</Message>;
  if (!config) return <Message>Failed to load this series.</Message>;

  const name = category.name ?? `Series ${seriesId}`;
  const options = config.options;
  // Picks plus values the picks leave no alternative to.
  const shown = shownSelection(options, selection);
  const resolved = config.resolved;
  const resolvedSku = resolved?.partNumber ?? null;
  // Our own sharper photo where the API's is a small one (data/seriesPhotos).
  const image = seriesPhoto(seriesId, selection) || resolved?.imageUrl || config.imageUrl || undefined;
  const imageAlt = resolvedSku ? `${name} — ${resolvedSku}` : name;
  const catalogId = categorySlug(bridge.catalog);
  const familyLabel = CATEGORIES.find((c) => c.id === catalogId)?.label ?? "High Pressure Products";
  const quote = quoteHref(seriesHeading(seriesId) ?? name, resolvedSku, shown);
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
      {/* Product area: the category pages' light hero gradient behind breadcrumb, gallery and configurator */}
      <Box sx={{ background: "linear-gradient(180deg, #E6F0FA 0%, #F5F9FD 55%, #FFFFFF 100%)", borderBottom: `1px solid ${LINE}` }}>
        <Breadcrumb category={familyLabel} categoryHref={`/products/${catalogId}`} name={seriesHeading(seriesId) ?? name} />
        <Wide sx={{ pt: { xs: 2.5, md: 3.5 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1fr)" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
            {/* Left: photo and trust tiles, kept in view while the configurator scrolls */}
            <Box sx={{ position: { md: "sticky" }, top: { md: 130 } }}>
              {image && <ZoomImage src={image} alt={imageAlt} onOpen={() => setZoomOpen(true)} />}
              <TrustTiles />
            </Box>

            {/* Right: title, key specs, configurator, result */}
            <Box>
              <Typography sx={{ color: BRAND, letterSpacing: "0.16em", fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", mb: 1 }}>
                Hiflux {familyLabel}
              </Typography>
              <Typography component="h1" sx={{ fontSize: { xs: "1.9rem", sm: "2.3rem", md: "2.9rem" }, fontWeight: 700, lineHeight: 1.12 }}>
                {seriesHeading(seriesId) ?? name}
              </Typography>
              <Box aria-hidden sx={{ width: 56, height: 4, bgcolor: BRAND, borderRadius: "2px", mt: { xs: 1.75, md: 2 } }} />
              {category.design && (
                <Typography sx={{ color: "text.primary", opacity: 0.78, fontSize: { xs: "0.98rem", md: "1.1rem" }, mt: { xs: 1.75, md: 2 }, lineHeight: 1.6 }}>{category.design}</Typography>
              )}

              <SpecStrip stats={specStats(category, options)} />

              <Box id="configure" sx={{ mt: 4.5, scrollMarginTop: "110px" }}>
                <OptionPicker noun={CONFIGURE_NOUN[catalogId] ?? "product"} options={options} selection={shown} onToggle={toggle} />
                <ResultPanel
                  config={config}
                  loading={isFetching}
                  selectedCount={Object.keys(selection).length}
                  justAdded={justAdded}
                  onAddToCart={onAddToCart}
                  variantsHref={variantsHref}
                  quoteHref={quote}
                />
                <DocLinks category={category} />
              </Box>
            </Box>
          </Box>
        </Wide>
      </Box>

      <SeriesDetails category={category} details={seriesDetailsFor(seriesId)} attributes={technicalAttributes(category, options)} quoteHref={quote} selection={shown} onPick={pickFromDetails} onSelect={selectOption} onPickModel={pickModel} />

      <ZoomDialog open={zoomOpen} onClose={() => setZoomOpen(false)} image={image} alt={imageAlt} />
    </Box>
  );
}
