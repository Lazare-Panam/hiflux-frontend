// Rules for the Dimensions section (DimensionsTable.tsx): which tab, pressure
// and drawing group to show for the configurator's choices. Plain functions,
// no React, so they are unit tested (tests/unit/series-details.test.ts).
import type { DimensionDrawing, DimensionRow, Dimensions } from "@/app/products/data/seriesDetails";

type Selection = Record<string, string>;

/** The visitor's own picks inside the section (used when the configurator has none). */
export type LocalPicks = { tab?: string; filter?: string; group?: string };

/** Models sharing one drawing: shown as photo + drawing + size table. */
export type DimensionGroup = {
  /** Stable key (the drawing's key). */
  key: string;
  /** Switch label, e.g. 'NPT Female Connection, 1/8" – 1/2"'. */
  label: string;
  drawing: DimensionDrawing;
  photo?: string;
  rows: DimensionRow[];
  /** Drawing letters used by these models, in table order. */
  letters: string[];
  hasCv: boolean;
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

/** A configurator choice wins; then the visitor's own pick, if still offered; then the first. */
const choose = (options: string[], chosen?: string, local?: string) =>
  [chosen, local].find((v) => v !== undefined && options.includes(v)) ?? options[0];

export function dimensionsView(dims: Dimensions, selection: Selection, local: LocalPicks): DimensionsView {
  const { tabOption, filterOption, sizeOption } = dims;
  const tab = choose(
    dims.tabs.map((t) => t.value),
    selection[tabOption],
    local.tab,
  );
  const inTab = dims.rows.filter((r) => r.match[tabOption] === tab);
  const filters = unique(inTab.map((r) => r.match[filterOption])).sort((a, b) => num(a) - num(b));
  const filter = choose(filters, selection[filterOption], local.filter);
  const rows = inTab.filter((r) => r.match[filterOption] === filter);

  const groups: DimensionGroup[] = unique(rows.flatMap((r) => (r.size && r.drawing ? [r.drawing] : []))).map((key) => {
    const gRows = rows.filter((r) => r.size && r.drawing === key);
    const drawing = dims.drawings[key];
    const sizes = gRows.map((r) => r.match[sizeOption]);
    const range = sizes.length > 1 ? `${sizes[0]} – ${sizes[sizes.length - 1]}` : sizes[0];
    const photoKey = gRows.find((r) => r.photo)?.photo;
    return {
      key,
      label: `${drawing.label ?? "Models"}, ${range}`,
      drawing,
      photo: photoKey ? dims.photos?.[photoKey] : undefined,
      rows: gRows,
      letters: unique(gRows.flatMap((r) => Object.keys(r.size?.dims ?? {}))),
      hasCv: gRows.some((r) => r.size?.cv),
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
