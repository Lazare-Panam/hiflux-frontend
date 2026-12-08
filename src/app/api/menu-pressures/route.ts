import { NextResponse } from "next/server";
import { getCatalog } from "@/api/useProductCatalog";
import { fetchConfiguratorState, fetchSeriesCategories } from "@/api/useSeriesCatalog";
import { SERIES_BRIDGE } from "@/api/seriesBridge";
import { LEFT_NAV, type NavSubItem } from "@/app/Common/Navbar/navData";
import { summarise, summariseSubset } from "@/app/products/data/seriesSummary";
import { sortOptionValues } from "@/app/products/components/3-series/configurator/optionSort";
import { EXTRA_CARDS, SUBGROUPS } from "@/app/products/data/categoryExtras";
import { seriesPhoto } from "@/app/products/data/seriesPhotos";
import { getProductVariants, type ProductVariant } from "@/api/useProductVariants";
import { specNumber } from "@/app/products/components/4-all-models/specSort";

// Mega menu "shop by" choices: menu item href -> groups of links (By Pressure,
// By Body Type, By Tube Size...). Read from the product API, never hardcoded,
// and cached for an hour.
//  - A series item (/products/<category>/<series>): one group per configurator
//    option with more than one value; each value opens the configurator with it
//    chosen (?opt.<Option>=<Value>).
//  - A type spread over several series (/products/<category>#<type>, e.g.
//    Safety Valve): one row per series/card in it, each opening its configurator.
export const revalidate = 3600;

/** One "By ..." row: where it goes, a one-line summary, and its values. */
export type MenuGroup = { name: string; href: string; summary: string; links: NavSubItem[] };

function summaryOf(name: string, labels: string[]): string {
  if (!labels.length) return "";
  const psis = labels.map(specNumber).filter((n): n is number => !!n);
  if (isPressure(name) && psis.length > 1) return `${Math.min(...psis).toLocaleString("en-GB")} – ${psiLabel(Math.max(...psis))}`;
  return labels.length <= 3 ? labels.join(", ") : `${labels.slice(0, 2).join(", ")} +${labels.length - 2} more`;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const psiLabel = (psi: number) => `${psi.toLocaleString("en-GB")} psi`;
const isPressure = (name: string) => /pressure/i.test(name);

/** "By Pressure" for a union or adapter: one link per class on side A (15,000 / 20,000 / 30,000 / 60,000 psi, then NPT). */
function sideClasses(path: string, option: string, values: string[]): MenuGroup {
  // "20,000 psi, 1/4\" (H2004)" -> "20,000 psi"; "NPT, 1/2\"" -> "NPT".
  const classOf = (v: string) => v.match(/^[\d,]+\s*psi/i)?.[0] ?? v.split(",")[0].trim();
  const classes = [...new Set(values.map(classOf))].sort((a, b) => (specNumber(a) ?? Infinity) - (specNumber(b) ?? Infinity));
  const label = (c: string) => (specNumber(c) ? psiLabel(specNumber(c)!) : `${c} Thread`);
  const href = (c: string) => `${path}?${new URLSearchParams({ [`opt.${option}`]: values.find((v) => classOf(v) === c)! })}`;
  const psis = classes.map(specNumber).filter((n): n is number => !!n);
  const range = psis.length > 1 ? `${psis[0].toLocaleString("en-GB")} – ${psiLabel(psis[psis.length - 1])}` : psis.length ? psiLabel(psis[0]) : "";
  const other = classes.filter((c) => !specNumber(c));
  return {
    name: "Pressure",
    href: href(classes[0]),
    summary: [range, ...other].filter(Boolean).join(" + "),
    links: classes.map((c) => ({ label: label(c), href: href(c) })),
  };
}

/** "By Size" for a union or adapter: one link per tube or pipe size on side A, each opening the configurator on its first port. */
function sideSizes(path: string, option: string, values: string[]): MenuGroup {
  // "20,000 psi, 1/4\" (H2004)" -> 1/4"; "NPT, 1/2\"" -> 1/2".
  const sizeOf = (v: string) => v.match(/(\d+(?:\/\d+)?)"/)?.[0] ?? v;
  const sizes = [...new Set(values.map(sizeOf))].sort((a, b) => (specNumber(a) ?? Infinity) - (specNumber(b) ?? Infinity));
  const href = (s: string) => `${path}?${new URLSearchParams({ [`opt.${option}`]: values.find((v) => sizeOf(v) === s)! })}`;
  return { name: "Size", href: href(sizes[0]), summary: summaryOf("Size", sizes), links: sizes.map((s) => ({ label: s, href: href(s) })) };
}

async function seriesGroups(path: string, series: string, ids: Map<string, number>): Promise<MenuGroup[]> {
  const id = ids.get(SERIES_BRIDGE[series]?.name ?? "");
  if (id === undefined) return [];
  const state = await fetchConfiguratorState(String(id), {});
  // Three ways in, like HIFLUX's shop: pressure, the valve's type option
  // (Body Type, Valve Type, Sealing Type...) and its size. Nothing else.
  const pick = (re: RegExp) => [...state.options].sort((a, b) => a.sortOrder - b.sortOrder).find((o) => re.test(o.name) && o.values.length > 1);
  // Unions and adapters have no pressure option: each side is a port
  // ("20,000 psi, 1/4\" (H2004)" or "NPT, 1/2\""). Like HIFLUX's shop, list
  // the classes of side A, each opening the configurator on its first port.
  if (!pick(/pressure/i)) {
    const side = pick(/^side a/i);
    if (side) {
      const values = sortOptionValues(side.values).map((v) => v.value);
      return [sideClasses(path, side.name, values), sideSizes(path, side.name, values)];
    }
  }
  // Series without a type option use their other choice in its place: ways
  // (manifold blocks), lines (tube support) or length (tube, nipples).
  return [pick(/pressure/i), pick(/type/i) ?? pick(/^(ways|lines|length)$/i), pick(/size/i)]
    .filter((o): o is NonNullable<typeof o> => !!o)
    .map((o) => {
      const values = sortOptionValues(o.values).map((v) => v.value);
      // "15,000 psi NPT" keeps its NPT so it doesn't read like plain 15,000 psi.
      const label = (v: string) => (isPressure(o.name) && /^[\d,]+\s*psi$/i.test(v.trim()) ? psiLabel(specNumber(v)!) : v);
      const labels = values.map(label);
      return {
        name: o.name,
        // Opens the configurator with this option's first value already chosen
        // (By Pressure -> the lowest rating), so the customer lands on real models.
        href: `${path}?${new URLSearchParams({ [`opt.${o.name}`]: values[0] })}`,
        summary: summaryOf(o.name, labels),
        links: values.map((v) => ({
          label: label(v),
          href: `${path}?${new URLSearchParams({ [`opt.${o.name}`]: v })}`,
        })),
      };
    });
}

async function typeGroups(category: string, type: string): Promise<MenuGroup[]> {
  const catalog = await getCatalog(category);
  const own = catalog.products.filter((p) => slug(p.tag ?? p.name) === type);
  const extra = (EXTRA_CARDS[category] ?? []).filter((x) => slug(x.tag) === type);
  const cards = [
    ...own.map((p) => ({ key: p.id, name: p.name, href: `/products/${category}/${p.id}`, sum: summarise(p) })),
    ...extra.map((x) => ({
      key: x.key,
      name: x.name,
      // Opens the source series' configurator with this kind already picked.
      href: `/products/${x.seriesCategory}/${x.seriesId}?${new URLSearchParams({ [`opt.${x.option}`]: x.optionValue })}`,
      sum: summariseSubset(x.seriesId, x.specKey, x.values),
    })),
  ];
  const sums = await Promise.all(cards.map((c) => c.sum));
  const groupsOf = SUBGROUPS[category] ?? {};

  // One row per card, each straight to its configurator, kinds kept together
  // (Safety Valve: Relief Valve - Factory Set / Field Adjustable / Proportional,
  // then Safety Head & Rupture Disc).
  const kindOf = (i: number) => groupsOf[cards[i].key] ?? "";
  const order = cards.map((_, i) => i).sort((x, y) => {
    const kinds = [...new Set(cards.map((_, i) => kindOf(i)))];
    return kinds.indexOf(kindOf(x)) - kinds.indexOf(kindOf(y)) || x - y;
  });
  return order.map((i) => {
    const kind = kindOf(i);
    const sameKind = kind ? cards.filter((_, j) => kindOf(j) === kind).length : 0;
    const psis = sums[i].pressures?.map((p) => p.psi) ?? [];
    const lo = Math.min(...psis);
    const hi = Math.max(...psis);
    const short = cards[i].name.replace(/^High Pressure /, "");
    const suffix = kind ? short.replace(new RegExp(`^${kind}\\s*-\\s*`), "") : short;
    return {
      name: !kind ? short : sameKind > 1 ? `${kind} - ${suffix}` : kind,
      href: cards[i].href,
      summary: !psis.length ? "" : lo === hi ? `Up To ${psiLabel(hi)}` : `${lo.toLocaleString("en-GB")} – ${psiLabel(hi)}`,
      links: [],
    };
  });
}

/** One model to show in the menu, like the shop's product card: a common
 *  configuration (20,000 psi, 1/4", straight) where the series has one. */
type Featured = { partNo: string; href: string; specs: string[] };

const partNo = (v: ProductVariant) => v.specs["SKU"] ?? v.specs["Catalog No"] ?? v.specs["Model"] ?? v.id.toUpperCase();
const SPEC_LABEL: Record<string, string> = { "Body Type": "Body", "Sealing Type": "Seal", "Valve Type": "Valve", "Tube Size": "Tube" };
const SPEC_KEYS = ["Pressure Rating", "Tube Size", "Size", "Body Type", "Valve Type", "Sealing Type", "Type"];

async function featured(seriesPath: string, seriesId: string, keep?: (v: ProductVariant) => boolean): Promise<Featured | null> {
  const { variants } = await getProductVariants(seriesId);
  const pool = keep ? variants.filter(keep) : variants;
  if (!pool.length) return null;
  const score = (v: ProductVariant) =>
    (specNumber(v.specs["Pressure Rating"] ?? "") === 20000 ? 4 : 0) +
    (/^1\/4"/.test(v.specs["Tube Size"] ?? v.specs["Size"] ?? "") ? 2 : 0) +
    (/straight/i.test(v.specs["Body Type"] ?? "") ? 1 : 0);
  const v = [...pool].sort((a, b) => score(b) - score(a))[0];
  const specs = SPEC_KEYS.filter((k) => v.specs[k])
    .slice(0, 3)
    .map((k) => {
      const val = v.specs[k];
      if (isPressure(k) && specNumber(val)) return `Pressure: ${psiLabel(specNumber(val)!)}`;
      return `${SPEC_LABEL[k] ?? k}: ${val}`;
    });
  const id = v.specs["SKU"] ?? v.id;
  return { partNo: partNo(v), href: `${seriesPath}/variants/${encodeURIComponent(id)}`, specs };
}

/** Everything the menu shows for one type: its photo, headline facts and the "By ..." rows. */
export type MenuEntry = { image: string | null; models: number; maxPsi: number | null; groups: MenuGroup[]; featured: Featured | null };

async function facts(category: string, series: string | undefined, type: string | null) {
  const catalog = await getCatalog(category);
  const own = catalog.products.filter((p) => (series ? p.id === series : slug(p.tag ?? p.name) === type));
  const extra = series ? [] : (EXTRA_CARDS[category] ?? []).filter((x) => slug(x.tag) === type);
  const sums = await Promise.all([...own.map((p) => summarise(p)), ...extra.map((x) => summariseSubset(x.seriesId, x.specKey, x.values))]);
  const psis = sums.map((s) => s.maxPsi).filter((n): n is number => n !== null);
  const first = own[0];
  const x = extra[0];
  const feat = await (first
    ? featured(`/products/${category}/${first.id}`, first.id)
    : x
      ? featured(`/products/${x.seriesCategory}/${x.seriesId}`, x.seriesId, (v) => x.values.includes(v.specs[x.specKey] ?? ""))
      : Promise.resolve(null)
  ).catch(() => null);
  return {
    featured: feat,
    image: (own[0] && seriesPhoto(own[0].id)) ?? own[0]?.thumbnailImage ?? extra[0]?.thumbnailImage ?? null,
    models: sums.reduce((n, s) => n + s.models, 0),
    maxPsi: psis.length ? Math.max(...psis) : null,
  };
}

export async function GET() {
  const items = LEFT_NAV.flatMap((n) => n.megaMenu ?? [])
    .filter((col) => col.pressureByType)
    .flatMap((col) => col.items);
  const cats = await fetchSeriesCategories().catch(() => []);
  const ids = new Map(cats.map((c) => [c.name, c.categoryId]));
  const entries = await Promise.all(
    items.map(async (it) => {
      const url = new URL(it.href, "http://x");
      const [, , category, series] = url.pathname.split("/");
      const type = url.hash.slice(1) || null;
      const [groups, info] = await Promise.all([
        (series ? seriesGroups(url.pathname, series, ids) : category && type ? typeGroups(category, type) : Promise.resolve([])).catch(() => []),
        facts(category, series, type).catch(() => ({ image: null, models: 0, maxPsi: null, featured: null })),
      ]);
      const entry: MenuEntry = { ...info, groups };
      return [it.href, entry] as const;
    }),
  );
  return NextResponse.json(Object.fromEntries(entries));
}
