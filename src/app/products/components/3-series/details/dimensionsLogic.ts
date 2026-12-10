// Rules for the Dimensions section (DimensionsTable.tsx): which tab, pressure
// and drawing group to show for the configurator's choices. Plain functions,
// no React, so they are unit tested (tests/unit/series-details.test.ts).
import type { DimensionDrawing, DimensionRow, Dimensions } from "@/app/products/data/seriesDetails";
import type { Selection } from "../configurator/configuratorLogic";

/** The visitor's own picks inside the section (used when the configurator has none). */
export type LocalPicks = { tab?: string; filter?: string; group?: string };

/** Models sharing one drawing: shown as the drawing + size table. */
export type DimensionGroup = {
  /** Stable key (the drawing's key). */
  key: string;
  /** Switch label, e.g. 'NPT Female Connection, 1/8" – 1/2"'. */
  label: string;
  drawing: DimensionDrawing;
  rows: DimensionRow[];
  /** Drawing letters used by these models, in table order. */
  letters: string[];
  hasCv: boolean;
  hasBlock: boolean;
};

export type DimensionsView = {
  tab: string;
  filters: string[];
  filter: string | undefined;
  groups: DimensionGroup[];
  /** The group on screen: the one holding the picked size, else the visitor's, else the first. */
  shown: DimensionGroup | undefined;
  /** Models with no published sizes ("Dimensions on request"). */
  onRequest: DimensionRow[];
};

const unique = <T,>(xs: T[]) => [...new Set(xs)];
const num = (v: string) => Number(v.replace(/[^\d.]/g, "")) || 0;

/** "15000psi" -> "15,000 psi"; anything else unchanged. */
export const valueLabel = (v: string) => (/^\d+psi$/.test(v) ? `${num(v).toLocaleString("en-GB")} psi` : v);

/** A configurator choice wins; then the visitor's own pick; then the starting model's value, if offered; then the first. */
const choose = (options: string[], ...prefs: (string | undefined)[]) => prefs.find((v) => v !== undefined && options.includes(v)) ?? options[0];

/** The tab and pressure on screen, the pressures that tab offers, and its rows at that pressure. */
function pickTabFilter(dims: Dimensions, selection: Selection, local: LocalPicks) {
  const { tabOption, filterOption } = dims;
  const tab = choose(
    dims.tabs.map((t) => t.value),
    selection[tabOption],
    local.tab,
    dims.start?.[tabOption],
  );
  const inTab = dims.rows.filter((r) => r.match[tabOption] === tab);
  const filters = unique(inTab.map((r) => r.match[filterOption])).sort((a, b) => num(a) - num(b));
  const filter = choose(filters, selection[filterOption], local.filter, dims.start?.[filterOption]);
  return { tab, filters, filter, rows: inTab.filter((r) => r.match[filterOption] === filter) };
}

export function dimensionsView(dims: Dimensions, selection: Selection, local: LocalPicks): DimensionsView {
  const { sizeOption } = dims;
  const { tab, filters, filter, rows } = pickTabFilter(dims, selection, local);

  const groups: DimensionGroup[] = unique(rows.flatMap((r) => (r.size && r.drawing ? [r.drawing] : []))).map((key) => {
    const gRows = rows.filter((r) => r.size && r.drawing === key);
    const drawing = dims.drawings[key];
    const sizes = gRows.map((r) => r.match[sizeOption]);
    const range = sizes.length > 1 ? `${sizes[0]} – ${sizes[sizes.length - 1]}` : sizes[0];
    return {
      key,
      label: `${drawing.label ?? "Models"}, ${range}`,
      drawing,
      rows: gRows,
      letters: unique(gRows.flatMap((r) => Object.keys(r.size?.dims ?? {}))),
      hasCv: gRows.some((r) => r.size?.cv),
      hasBlock: gRows.some((r) => r.size?.block),
    };
  });

  const pickedSize = selection[sizeOption];
  const shown =
    groups.find((g) => pickedSize !== undefined && g.rows.some((r) => r.match[sizeOption] === pickedSize)) ??
    groups.find((g) => g.key === local.group) ??
    groups[0];

  return { tab, filters, filter, groups, shown, onRequest: rows.filter((r) => !r.size) };
}

/**
 * HIFLUX's photo of the model the Dimensions tab is on (same body type and
 * pressure, filled in the same way when not picked yet, and the tube size if
 * picked), or undefined when there isn't one. For 10,000 and 15,000 psi HIFLUX
 * uses photos of NV11 samples (stamped 7,500 / 11,500 psi) on its own sites too.
 */
export function modelPhoto(dims: Dimensions | undefined, selection: Selection): string | undefined {
  if (!dims) return undefined;
  const rows = pickTabFilter(dims, selection, {}).rows.filter((r) => r.photo);
  // With a size chosen, only that size's photo; otherwise a standard (configurable) model's.
  const size = selection[dims.sizeOption];
  const row = size ? rows.find((r) => r.match[dims.sizeOption] === size) : (rows.find((r) => r.configurable !== false) ?? rows[0]);
  return row?.photo ? dims.photos?.[row.photo] : undefined;
}

/**
 * Whether a row is the model the configurator points at: it agrees with every
 * choice it has a value for, and at least one choice beyond the tab and
 * pressure (e.g. the tube size) is made.
 */
export function isPickedRow(dims: Dimensions, row: DimensionRow, selection: Selection): boolean {
  const relevant = Object.entries(selection).filter(([k]) => k in row.match);
  const agrees = relevant.every(([k, v]) => row.match[k] === v);
  const narrowed = relevant.some(([k]) => k !== dims.tabOption && k !== dims.filterOption);
  return agrees && narrowed;
}
