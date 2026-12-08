/**
 * The series configurator's rules as plain functions (no React), so they are
 * easy to read and to test (tests/unit/configurator-logic.test.ts).
 */
import type { ConfiguratorOption, SeriesCategory } from "@/api/useSeriesCatalog";
import { sortOptionValues } from "./optionSort";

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
    ...options.map((o): [string, string] => [o.name, sortOptionValues(o.values).map((v) => v.value).join(", ")]),
  ]);
}

/** "1/4\" – 1\"" for an option (or its one value); null when the series hasn't got it. */
export function optionRange(options: ConfiguratorOption[], optionName: string): string | null {
  const o = options.find((x) => x.name.toLowerCase() === optionName.toLowerCase());
  if (!o || o.values.length === 0) return null;
  const v = sortOptionValues(o.values).map((x) => x.value);
  return v.length === 1 ? v[0] : `${v[0]} – ${v[v.length - 1]}`;
}

/** The four boxes under the title: pressure, tube size, body and seat. */
export function specStats(category: SeriesCategory, options: ConfiguratorOption[]): [string, string][] {
  return withValues([
    ["Pressure", optionRange(options, "Pressure Rating")],
    ["Tube size", optionRange(options, "Tube Size")],
    ["Body", category.bodyMaterial],
    ["Seat", category.seatMaterial],
  ]);
}
