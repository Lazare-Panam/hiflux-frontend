import type { ConfiguratorValue } from "@/api/useSeriesCatalog";

// Order of an option's values on the series configurator: by size or rating
// when the values are numbers (1/8" before 1/4", 10,000 before 15,000 psi),
// otherwise alphabetical. Shared with the mega menu, so its "By ..." links
// pick the value the configurator shows first.

function magnitude(s: string): number {
  const str = s.replace(/["”,]/g, "").trim();
  const mixed = str.match(/^(\d+)\s+(\d+)\/(\d+)/);
  if (mixed) return +mixed[1] + +mixed[2] / +mixed[3];
  const frac = str.match(/^(\d+)\/(\d+)/);
  if (frac) return +frac[1] / +frac[2];
  const num = str.match(/^(\d+(?:\.\d+)?)/);
  if (num) return +num[1];
  return NaN;
}

export function sortOptionValues(values: ConfiguratorValue[]): ConfiguratorValue[] {
  return [...values].sort((a, b) => {
    const ma = magnitude(a.value);
    const mb = magnitude(b.value);
    if (!Number.isNaN(ma) && !Number.isNaN(mb)) return ma - mb;
    return a.value.localeCompare(b.value);
  });
}
