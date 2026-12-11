/**
 * The series configurator's rules as plain functions (no React), so they are
 * easy to read and to test (tests/unit/configurator-logic.test.ts).
 */
import type { ConfiguratorOption, SeriesCategory } from "@/api/useSeriesCatalog";
import { sortOptionValues } from "./optionSort";
import type { TypeCards } from "@/app/products/data/seriesDetails";
import { valueLabel } from "../details/dimensionsLogic";
import { paletteAt, type Palette } from "@/app/Common/studio";

/** "Configure your ..." per category. */
export const CONFIGURE_NOUN: Record<string, string> = {
  "high-pressure-valves": "valve",
  "high-pressure-fittings": "fitting",
  "high-pressure-tubing": "tubing",
  "union-adapters": "adapter",
  "high-pressure-regulators": "regulator",
};

/** A choice per option name, e.g. { "Tube Size": "1/4\"" }. */
export type Selection = Record<string, string>;

/**
 * Choices given in the page link: ?opt.Valve+Type=Bleed+Valve -> { "Valve Type": "Bleed Valve" }.
 * Only opt.* keys count, so tracking parameters (utm_*, gclid) are ignored.
 */
export function choicesFromQuery(qs: string): Selection {
  const q = new URLSearchParams(qs);
  return Object.fromEntries([...q.entries()].filter(([k]) => k.startsWith("opt.")).map(([k, v]) => [k.slice(4), v]));
}

/** Clicking a value picks it; clicking the picked value again clears that option. */
export function toggleChoice(prev: Selection, optionName: string, value: string): Selection {
  return prev[optionName] === value
    ? Object.fromEntries(Object.entries(prev).filter(([k]) => k !== optionName))
    : { ...prev, [optionName]: value };
}

/**
 * What the buttons show as chosen: the visitor's picks, plus any option left
 * with a single possible value (e.g. after 150000psi + 3-Way 2 Stem only 3/8"
 * remains), since the part number already depends on it. The visitor's own
 * picks stay separate, so clearing a pick frees the values it forced.
 */
export function shownSelection(options: ConfiguratorOption[], picked: Selection): Selection {
  const forced = options.flatMap((o) => {
    if (picked[o.name] !== undefined) return [];
    const open = o.values.filter((v) => v.available);
    return open.length === 1 ? [[o.name, open[0].value] as const] : [];
  });
  return { ...picked, ...Object.fromEntries(forced) };
}

/** Only the label/value pairs that actually have a value. */
const withValues = (rows: [string, string | null | undefined][]) =>
  rows.filter((e): e is [string, string] => Boolean(e[1]));

/** Rows for the "Technical attributes" table: the series facts, then every option's values. */
export function technicalAttributes(category: SeriesCategory, options: ConfiguratorOption[]): [string, string][] {
  return withValues([
    ["Design", category.design],
    ["Body material", category.bodyMaterial],
    ["Seat material", category.seatMaterial],
    ["Temperature range", category.temperatureRange],
    ["Approvals", category.approvals],
    ...options.map((o): [string, string] => [o.label ?? o.name, sortOptionValues(o.values).map((v) => v.label ?? v.value).join(", ")]),
  ]);
}

/** "1/4\" – 1\"" for an option (or its one value), by display label; null when the series hasn't got it. */
export function optionRange(options: ConfiguratorOption[], optionName: string): string | null {
  const o = options.find((x) => x.name.toLowerCase() === optionName.toLowerCase());
  if (!o || o.values.length === 0) return null;
  const v = sortOptionValues(o.values).map((x) => x.label ?? x.value);
  return v.length === 1 ? v[0] : `${v[0]} – ${v[v.length - 1]}`;
}

/**
 * "10000psi – 150000psi" -> "10,000 – 150,000 psi"; set ranges ("3,000 – 11,000 psi
 * – 45,000 – 60,000 psi") -> "3,000 – 60,000 psi"; anything without psi unchanged.
 */
export function tidyPsi(range: string | null): string | null {
  if (!range || !/psi/i.test(range)) return range;
  const nums = [...range.matchAll(/\d[\d,]*/g)].map((m) => Number(m[0].replace(/,/g, "")).toLocaleString("en-GB"));
  if (nums.length === 0) return range;
  return nums.length === 1 ? `${nums[0]} psi` : `${nums[0]} – ${nums[nums.length - 1]} psi`;
}

/** The four boxes under the title: pressure, tube size, body and seat. */
export function specStats(category: SeriesCategory, options: ConfiguratorOption[]): [string, string][] {
  return withValues([
    ["Pressure", tidyPsi(optionRange(options, "Pressure Rating"))],
    ["Tube size", optionRange(options, "Tube Size")],
    ["Body", category.bodyMaterial],
    ["Seat", category.seatMaterial],
  ]);
}

/**
 * Link to the enquiry form with this model filled in: the part number (or the
 * series name while it is unfinished) in the product field, and the choices
 * in the message, e.g. "/contact?part=NV10VS08-T&spec=...".
 */
export function quoteHref(seriesName: string, partNumber: string | null, choices: Selection, options: ConfiguratorOption[] = []): string {
  const picked = Object.entries(choices).map(([name, value]) => {
    const o = options.find((x) => x.name === name);
    return `${o?.label ?? name}: ${o?.values.find((v) => v.value === value)?.label ?? value}`;
  });
  const spec = [
    partNumber ? `Please quote ${partNumber} (${seriesName}).` : `Please quote ${seriesName}.`,
    picked.length > 0 ? `Specification: ${picked.join(", ")}.` : "",
    "Quantity: ",
  ]
    .filter(Boolean)
    .join("\n");
  const params = new URLSearchParams({ part: partNumber ?? seriesName, spec });
  return `/contact?${params.toString()}`;
}

/** Extra words for an option's values: each body type's part-number code, what it does and its flow drawing. */
export type OptionNotes = Record<string, Record<string, { code: string; text: string; image?: string }>>;

/** Each type's part-number code and description, keyed by option and value, for the configurator chips. */
export function typeNotes(types: TypeCards | undefined): OptionNotes {
  if (!types) return {};
  return { [types.option]: Object.fromEntries(types.items.map((t) => [t.value, { code: t.code, text: t.description, image: t.flowImage }])) };
}

/** Each type's flow-pattern drawing by its part-number code (e.g. "-S"), for the part-number guide. */
export function typeImagesByCode(types: TypeCards | undefined): Record<string, string> {
  if (!types) return {};
  return Object.fromEntries(types.items.flatMap((t) => (t.flowImage ? [[t.code, t.flowImage]] : [])));
}

/**
 * A line for the picked type's photo when the pressure stamped on that valve
 * isn't the pressure chosen (HIFLUX has no photo at every rating), so the
 * stamp doesn't read as the visitor's model.
 */
export function typePhotoNote(types: TypeCards | undefined, choices: Selection, pressureOption: string): string | undefined {
  const picked = types && types.items.find((t) => t.value === choices[types.option]);
  const chosen = choices[pressureOption];
  if (!picked?.imageRating || !chosen || chosen === picked.imageRating) return undefined;
  const shows = picked.imageModel ? `${picked.imageModel}, ${valueLabel(picked.imageRating)}` : `the ${valueLabel(picked.imageRating)} model`;
  return `Photo shows ${shows}; yours is ${valueLabel(chosen)}.`;
}

/** An option value's display label (from SERIES_OPTION_LABELS), else the value. */
export function labelOf(options: ConfiguratorOption[], name: string, value: string): string {
  return options.find((o) => o.name === name)?.values.find((v) => v.value === value)?.label ?? value;
}

/** The photo of the picked type (e.g. the angle valve once "Angle" is chosen), if there is one. */
export function typePhoto(types: TypeCards | undefined, choices: Selection): string | undefined {
  const picked = types && choices[types.option];
  return picked ? types.items.find((t) => t.value === picked)?.image : undefined;
}

/**
 * The studio colour behind the main photo: one colour per body type, in the
 * site-wide studio order (1st type blue, 2nd green, 3rd warm, 4th lavender, 5th blue…),
 * so the same body type always gets the same colour. `order` is the types in
 * their usual order; an unknown or unpicked type gets the first colour.
 */
export function photoPalette(order: string[], value: string | undefined): Palette {
  return paletteAt(Math.max(0, value ? order.indexOf(value) : 0));
}
