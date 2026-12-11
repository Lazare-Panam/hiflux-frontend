// Rules for the Dimensions section (DimensionsTable.tsx): which tab, pressure
// and drawing group to show for the configurator's choices. Plain functions,
// no React, so they are unit tested (tests/unit/series-details.test.ts).
import type { DimensionDrawing, DimensionRow, Dimensions } from "@/app/products/data/seriesDetails";
import type { Selection } from "../configurator/configuratorLogic";

/** The visitor's own picks inside the section (used when the configurator has none). */
export type LocalPicks = {
  tab?: string;
  filter?: string;
  group?: string;
  /** The configurator choices `group` was clicked under (see selectionKey); a later change of choice drops it. */
  groupFor?: string;
};

/** A stable key for the configurator's choices. */
export const selectionKey = (selection: Selection) =>
  JSON.stringify(Object.entries(selection).sort(([a], [b]) => a.localeCompare(b)));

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
  hasCad: boolean;
  hasRange: boolean;
  hasOutlet: boolean;
  hasOrifice: boolean;
};

export type DimensionsView = {
  tab: string;
  filters: string[];
  filter: string | undefined;
  groups: DimensionGroup[];
  /** The group on screen: see dimensionsView. */
  shown: DimensionGroup | undefined;
  /** Models with no published sizes ("Dimensions on request"). */
  onRequest: DimensionRow[];
};

const unique = <T,>(xs: T[]) => [...new Set(xs)];
const num = (v: string) => Number(v.replace(/[^\d.]/g, "")) || 0;

/** "15000psi" -> "15,000 psi"; anything else unchanged. */
export { unitCaps } from "@/app/products/components/shared/unitCaps";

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

/** The drawing and size table for some models sharing one drawing. */
function groupOf(dims: Dimensions, key: string, gRows: DimensionRow[]): DimensionGroup {
  const drawing = dims.drawings[key];
  const sizes = gRows.map((r) => r.match[dims.sizeOption]);
  const range = sizes.length > 1 ? `${sizes[0]} – ${sizes[sizes.length - 1]}` : sizes[0];
  return {
    key,
    label: `${drawing.label ?? "Models"}, ${range}`,
    drawing,
    rows: gRows,
    letters: unique(gRows.flatMap((r) => Object.keys(r.size?.dims ?? {}))),
    hasCv: gRows.some((r) => r.size?.cv),
    hasBlock: gRows.some((r) => r.size?.block),
    hasCad: gRows.some((r) => r.cad),
    hasRange: gRows.some((r) => r.size?.range),
    hasOutlet: gRows.some((r) => r.size?.outlet),
    hasOrifice: gRows.some((r) => r.size?.orifice),
  };
}

/**
 * Whether a legend entry ("A: …", "G, H: …", "B–E: …") names a letter these
 * sizes use, so one model's page lists only its own letters. "ØC" counts as C.
 */
export function legendApplies(entry: string, letters: string[], hasBlock = false): boolean {
  const used = new Set(letters.flatMap((l) => [l, l.replace(/^Ø/, "")]));
  return entry
    .split(":")[0]
    .split(/,\s*/)
    .map((t) => t.trim())
    .some((t) => {
      if (t === "Block" && hasBlock) return true;
      const range = t.match(/^([A-Z])\s*[–-]\s*([A-Z])$/);
      if (!range) return used.has(t);
      const [a, z] = [range[1].charCodeAt(0), range[2].charCodeAt(0)];
      return [...used].some((u) => u.length === 1 && u.charCodeAt(0) >= a && u.charCodeAt(0) <= z);
    });
}

/**
 * One model's own photo, and its drawing and size row (with CAD files), for
 * the model's page. Undefined when the family data doesn't list the model.
 */
export function modelSizes(dims: Dimensions | undefined, sku: string): { row: DimensionRow; group?: DimensionGroup; photo?: string } | undefined {
  const row = dims?.rows.find((r) => r.partNumber.toLowerCase() === sku.toLowerCase());
  if (!dims || !row) return undefined;
  return {
    row,
    group: row.size && row.drawing ? groupOf(dims, row.drawing, [row]) : undefined,
    photo: row.photo ? dims.photos?.[row.photo] : undefined,
  };
}

export function dimensionsView(dims: Dimensions, selection: Selection, local: LocalPicks): DimensionsView {
  const { sizeOption } = dims;
  const { tab, filters, filter, rows } = pickTabFilter(dims, selection, local);

  const groups = unique(rows.flatMap((r) => (r.size && r.drawing ? [r.drawing] : []))).map((key) =>
    groupOf(dims, key, rows.filter((r) => r.size && r.drawing === key)),
  );

  // The visitor's own switch (until the configurator choices change), then the
  // group holding the configured model (e.g. the NPT one for BVN03S04-S), then
  // the one holding the picked size, then the first.
  const pickedSize = selection[sizeOption];
  const ownPick = local.groupFor === undefined || local.groupFor === selectionKey(selection) ? local.group : undefined;
  const shown =
    groups.find((g) => g.key === ownPick) ??
    groups.find((g) => g.rows.some((r) => isPickedRow(dims, r, selection))) ??
    groups.find((g) => pickedSize !== undefined && g.rows.some((r) => r.match[sizeOption] === pickedSize)) ??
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
