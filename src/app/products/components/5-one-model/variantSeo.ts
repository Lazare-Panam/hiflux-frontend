/**
 * Page title, H1 and meta description for one model (SKU) page.
 *
 * Spec-driven SEO strings, shared by generateMetadata (title/description) and the
 * on-page H1 so they stay in lockstep. Title is one shared pattern for every
 * series; a few series need bespoke H1/description copy (per the SEO briefs), so
 * those branch below. Everything is derived from real variant specs — nothing is
 * asserted that the data can't back, except where a brief has been confirmed
 * (ball valves: "Trunnion" type and Finish "180" = 180°C high-temp PEEK-seat).
 */
export function buildVariantSeo(
  productId: string,
  sku: string,
  seriesName: string,
  specs: Record<string, string>,
) {
  // "High Pressure Needle Valve - Ultra High Pressure" -> "High Pressure Needle Valve".
  // Only a trailing "... - <x> Pressure" class qualifier is stripped, so names like
  // "BPR - Back Pressure Regulator" are left intact.
  const productType =
    seriesName.replace(/\s*-\s*[\w\s]*pressure$/i, "").trim() || seriesName;
  const size = specs["Tube Size"] || specs["Size"] || "";
  const pressure = specs["Pressure Rating"] || "";
  const priceStr = specs["Price"] || "";

  // Shared title: "{SKU} {Type}, {size}, {pressure}" (+ " | Hiflux" only when <=60).
  const titleBase = [`${sku} ${productType}`, size, pressure]
    .filter(Boolean)
    .join(", ");
  // Brand first so every SKU title carries HIFLUX; normal case, not all capitals
  // (both flagged in the Dec 2026 SEO fact check). " | Hiflux UK" only when it fits.
  const branded = `HIFLUX ${titleBase}`;
  const title = (branded + " | Hiflux UK").length <= 60 ? `${branded} | Hiflux UK` : branded;

  // Ball valves (ball-med-20k): trunnion type, orifice + finish-version copy.
  // Finish "180" confirmed as the 180°C high-temp (PEEK seat) version.
  if (productId === "ball-med-20k") {
    const orifice = specs["Orifice Size"] || "";
    const finish = specs["Finish"] || "";
    const versionH1 =
      finish === "180" ? "180°C Version" : finish === "Standard" ? "Standard" : finish;
    const versionDesc =
      finish === "180"
        ? "180°C high-temp version"
        : finish === "Standard"
          ? "standard version"
          : finish && `${finish} version`;

    const h1 = [`${sku} High Pressure Trunnion Ball Valve`, size, pressure, versionH1]
      .filter(Boolean)
      .join(", ");

    let description = `HIFLUX ${sku} trunnion high pressure ball valve`;
    if (size) description += `, ${size} tube`;
    if (orifice) description += `, ${orifice} orifice`;
    if (pressure) description += `, rated ${pressure}`;
    if (versionDesc) description += `, ${versionDesc}`;
    // No price in meta descriptions: it goes stale on every price change and
    // Google takes the price from the Offer schema (decided 3 Dec 2026).
    description += priceStr ? `. Order online or request a quote.` : `. Request a quote.`;

    return { productType, title, h1, description };
  }

  // Generic: covers check valves (via "Sealing Type") and every other series.
  const seal = specs["Sealing Type"] || "";
  const h1 = [titleBase, seal && `${seal} Seal`].filter(Boolean).join(", ");

  let description = `HIFLUX ${sku} ${productType.toLowerCase()}`;
  if (size) description += `, ${size} tube`;
  if (pressure) description += `, rated ${pressure}`;
  if (seal) description += `, ${seal.toLowerCase()} seal`;
  description += priceStr ? `. Order online or request a UK quote.` : `. Request a UK quote.`;

  return { productType, title, h1, description };
}
