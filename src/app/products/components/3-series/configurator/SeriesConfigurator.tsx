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
import { BRAND, LINE, innerCardSx } from "./styles";
import { HEADER_HEIGHT } from "@/app/Common/Navbar/constants";
import { PANEL_BLUE } from "@/app/Common/ui";
import Wide from "@/app/products/components/shared/Wide";
import {
  CONFIGURE_NOUN,
  choicesFromQuery,
  quoteHref,
  typeNotes,
  typePhoto,
  typePhotoNote,
  shownSelection,
  specStats,
  technicalAttributes,
  toggleChoice,
  type Selection,
  photoPalette,
} from "./configuratorLogic";
import UrlSelection from "./UrlSelection";
import { LoadingState, Message } from "./LoadingState";
import Breadcrumb from "./Breadcrumb";
import ZoomImage from "./ZoomImage";
import { useStickyColumn } from "./useStickyColumn";
import { STUDIO_ORDER, StudioBackdrop } from "@/app/Common/studio";
import ZoomDialog from "./ZoomDialog";
import SpecStrip from "./SpecStrip";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import OptionPicker from "./OptionPicker";
import { withOptionLabels } from "@/api/seriesCategoryFixes";
import { modelPhoto } from "../details/dimensionsLogic";
import ResultPanel from "./ResultPanel";
import DocLinks, { hasDocs } from "./DocLinks";
import TrustTiles from "./TrustTiles";
import OverviewAndFeatures from "./OverviewAndFeatures";
import DetailPanel from "../details/DetailPanel";
import { detailTabs } from "../details/detailTabs";
import QuoteBand from "../details/QuoteBand";
import SeriesFaq from "../details/SeriesFaq";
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
  const scrollToConfigure = () => document.getElementById("configure")?.scrollIntoView({ behavior: "smooth", block: "start" });
  // A row in the Dimensions table picks that exact model.
  // Only the configurator's own options: a row can also carry values for the
  // Dimensions section alone (e.g. a relief valve's number of inlets).
  const pickModel = (choices: Selection) => {
    const names = new Set(config?.options.map((o) => o.name));
    setSelection(Object.fromEntries(Object.entries(choices).filter(([k]) => names.has(k))));
    scrollToConfigure();
  };

  // Before the early returns below: hooks must run on every render.
  const [leftColRef, leftColSx] = useStickyColumn<HTMLDivElement>();
  const [rightColRef, rightColSx] = useStickyColumn<HTMLDivElement>();

  if (!bridge) return <Message>Series not found.</Message>;
  if (catLoading || cfgLoading) return <LoadingState seriesId={seriesId} />;
  if (!category) return <Message>This series isn’t available yet.</Message>;
  if (!config) return <Message>Failed to load this series.</Message>;

  const name = category.name ?? `Series ${seriesId}`;
  // The API's option names, with display labels where they mean nothing to a buyer.
  const options = withOptionLabels(config.options, category.name);
  // Picks plus values the picks leave no alternative to.
  const shown = shownSelection(options, selection);
  const resolved = config.resolved;
  const resolvedSku = resolved?.partNumber ?? null;
  const details = seriesDetailsFor(seriesId, shown);
  // HIFLUX's photo of the picked body type at the picked pressure, else our
  // own sharper photo where the API's is a small one (data/seriesPhotos), else
  // the body type's photo, else the API's.
  const ownPhoto = modelPhoto(details?.dimensions, shown) || seriesPhoto(seriesId, selection);
  const image = ownPhoto || typePhoto(details?.types, shown) || resolved?.imageUrl || config.imageUrl || undefined;
  const notes = typeNotes(details?.types);
  // When the body type's photo stands in for a rating HIFLUX has no photo of, say so.
  const noteOption = details?.types?.photoNoteOption;
  // With one photo per type, the photo before a type is picked is the starting model's.
  const typeOpt = details?.types?.option;
  const noteChoices = noteOption && typeOpt && !shown[typeOpt] ? { ...shown, [typeOpt]: details?.dimensions?.start?.[typeOpt] ?? details.types!.items[0]?.value } : shown;
  const photoNote = details?.dimensions && (noteOption || !ownPhoto) ? typePhotoNote(details.types, noteChoices, noteOption ?? details.dimensions.filterOption) : undefined;
  // Backdrop colour follows the body type (or the first option when the series has no body types).
  const typeOption = details?.types?.option ?? options[0]?.name ?? "";
  const typeOrder = details?.types?.items.map((t) => t.value) ?? options[0]?.values.map((v) => v.value) ?? [];
  const palette = photoPalette(typeOrder, shown[typeOption] ?? details?.dimensions?.start?.[typeOption]);
  const imageAlt = resolvedSku ? `${name} — ${resolvedSku}` : name;
  const catalogId = categorySlug(bridge.catalog);
  const familyLabel = CATEGORIES.find((c) => c.id === catalogId)?.label ?? "High Pressure Products";
  const heading = seriesHeading(seriesId) ?? name;
  const quote = quoteHref(heading, resolvedSku, shown, options);
  const variantsHref = `/products/${catalogId}/${seriesId}/variants`;
  const modelHref = (partNumber: string) => `${variantsHref}/${partNumber.toLowerCase()}`;
  const tabs = detailTabs({ details, attributes: technicalAttributes(category, options), about: <OverviewAndFeatures category={category} />, selection: shown, onPickModel: pickModel, modelHref });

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
      {/* Product area. The title sits on a studio band in the body type's colour (the same as the photo's);
          under it one white panel runs the full width of the page: photo and configurator left, detail tabs right */}
      <Box sx={{ borderBottom: `1px solid ${LINE}` }}>
        <Box sx={{ position: "relative" }}>
          <Box aria-hidden sx={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            {STUDIO_ORDER.map((p) => (
              <Box key={p} sx={{ position: "absolute", inset: 0, opacity: p === palette ? 1 : 0, transition: "opacity 0.5s ease" }}>
                <StudioBackdrop palette={p} horizon={66} />
              </Box>
            ))}
            {/* Melts slowly into the white below, so there is no edge between the band and the panel */}
            <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.6) 70%, #fff 100%)" }} />
          </Box>
          <Box sx={{ position: "relative" }}>
            <Breadcrumb category={familyLabel} categoryHref={`/products/${catalogId}`} name={heading} />
          </Box>
          <Wide sx={{ position: "relative", pt: { xs: 2.5, md: 3 }, pb: { xs: 4, md: 5 } }}>
            <Typography sx={{ color: BRAND, letterSpacing: "0.16em", fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", mb: 1 }}>
              Hiflux {familyLabel}
            </Typography>
            <Typography component="h1" sx={{ fontSize: { xs: "1.9rem", sm: "2.3rem", md: "2.7rem" }, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              {heading}
            </Typography>
            {category.design && (
              <Typography sx={{ color: "text.secondary", fontSize: { xs: "0.98rem", md: "1.08rem" }, mt: 1.25, lineHeight: 1.6 }}>{category.design}</Typography>
            )}
            {/* Short brand-blue bar under the title */}
            <Box aria-hidden sx={{ width: 72, height: 3, bgcolor: BRAND, mt: { xs: 2.5, md: 3 } }} />
          </Wide>
        </Box>

        {/* The panel: white, carrying on from the band's faded foot with no line between them */}
        <Box sx={{ bgcolor: "#fff" }}>
          <Wide sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 6, md: 8 } }}>
            {/* Photo and configurator on the left, the detail tabs on the right, with no cards between them */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 5fr) minmax(0, 7fr)" },
                gap: { xs: 4, md: 5 },
                alignItems: "start",
              }}
            >
              {/* Each column sticks so the shorter one never leaves an empty gap (useStickyColumn) */}
              <Box ref={leftColRef} sx={leftColSx}>
                {/* Photo and key specs */}
                <Box sx={innerCardSx}>
                  {image && <ZoomImage src={image} alt={imageAlt} palette={palette} onOpen={() => setZoomOpen(true)} />}
                  <SpecStrip stats={specStats(category, options)} />
                </Box>
                {photoNote && (
                  <Typography sx={{ mt: 1, fontSize: "0.8rem", color: "text.secondary", display: "flex", alignItems: "center", gap: 0.75 }}>
                    <InfoOutlinedIcon sx={{ fontSize: 16, color: BRAND }} /> {photoNote}
                  </Typography>
                )}

                <Box id="configure" sx={{ mt: { xs: 3, md: 4 }, scrollMarginTop: HEADER_HEIGHT + 22 }}>
                  <OptionPicker noun={CONFIGURE_NOUN[catalogId] ?? "product"} options={options} selection={shown} picked={selection} onToggle={toggle} notes={notes} />
                  <ResultPanel
                    config={config}
                    loading={isFetching}
                    selectedCount={Object.keys(selection).length}
                    justAdded={justAdded}
                    onAddToCart={onAddToCart}
                    variantsHref={variantsHref}
                    quoteHref={quote}
                    options={options}
                  />
                </Box>
              </Box>

              {/* Right: the detail tabs, then the datasheet and trust tiles */}
              <Box ref={rightColRef} sx={{ ...rightColSx, minWidth: 0 }}>
                <DetailPanel tabs={tabs} />
                {hasDocs(category) && (
                  <Box sx={{ mt: 4 }}>
                    <DocLinks category={category} />
                  </Box>
                )}
                <TrustTiles />
              </Box>
            </Box>
          </Wide>
        </Box>
      </Box>

      {details?.faq && (
        <>
          <QuoteBand quoteHref={quote} />
          <SeriesFaq faq={details.faq} bg={PANEL_BLUE} />
        </>
      )}

      <ZoomDialog open={zoomOpen} onClose={() => setZoomOpen(false)} image={image} alt={imageAlt} palette={palette} />
    </Box>
  );
}
