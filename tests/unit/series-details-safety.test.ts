import { describe, expect, it } from "vitest";
import { seriesDetailsFor } from "@/app/products/data/seriesDetails";
import { dimensionsView, isPickedRow, modelSizes } from "@/app/products/components/3-series/details/dimensionsLogic";

// Safety valves: the relief valves (one series, plus two valve types of the
// special valves series) and the safety head and rupture disc (two types of
// the fitting accessories series). The checks every family gets are in
// series-details.test.ts.

describe("series details: relief valves", () => {
  const fs = seriesDetailsFor("saf-rel-factory-60k")!.dimensions!;
  const fa = seriesDetailsFor("spc-ctrl-75k", { "Valve Type": "Relief Valve - Field Adjustable" })!.dimensions!;
  const pp = seriesDetailsFor("spc-ctrl-75k", { "Valve Type": "Relief Valve - Proportional" })!.dimensions!;

  it("special valves of other types, or none picked, have no details yet", () => {
    expect(seriesDetailsFor("spc-ctrl-75k")).toBeUndefined();
    expect(seriesDetailsFor("spc-ctrl-75k", { "Valve Type": "Bleed Valve" })).toBeUndefined();
  });

  it("has HIFLUX's 11 models, each with its set range, outlet and CAD files", () => {
    const all = [...fs.rows, ...fa.rows, ...pp.rows];
    expect(all.map((r) => r.partNumber)).toEqual(["RV11FSS09", "RV21FSS09", "RV30FSS09", "RV45FSS09", "RV60FSS09", "RV10FAS04-1", "RV10FAS04-2", "RV20FAS04-1", "RV20FAS04-2", "RV15PPS08N", "RV20PPS09"]);
    for (const r of all) {
      expect(r.size?.range, r.partNumber).toMatch(/^[\d,]+ – [\d,]+$/);
      expect(r.size?.outlet, r.partNumber).toMatch(/NPT$/);
      expect(r.cad?.pdf).toBe(`https://pblol2.blob.core.windows.net/hiflux/relief-valve/cad/${r.partNumber}.pdf`);
      expect(r.cad?.step).toBe(`https://pblol2.blob.core.windows.net/hiflux/relief-valve/cad/${r.partNumber}.zip`);
    }
  });

  it("factory set: the five set ranges in one table, the picked one highlighted", () => {
    const v = dimensionsView(fs, { "Pressure Rating": "30,000 psi" }, {});
    expect(v.shown?.rows.map((r) => r.partNumber)).toHaveLength(5);
    expect(v.shown?.rows.filter((r) => isPickedRow(fs, r, { "Pressure Rating": "30,000 psi" })).map((r) => r.partNumber)).toEqual(["RV30FSS09"]);
    expect(fs.rows.find((r) => r.partNumber === "RV11FSS09")?.size).toMatchObject({ range: "3,000 – 11,000", orifice: "6.2", port: "H6009" });
  });

  it("field adjustable: the configurator can't tell the four apart, so no row picks a model", () => {
    expect(fa.rows.every((r) => r.configurable === false)).toBe(true);
    expect(fa.rows.map((r) => r.size?.port)).toEqual(['1/4" NPT', '1/4" NPT', "H2004", "H2004"]);
  });

  it("proportional: the size picks the model", () => {
    const sel = { "Valve Type": "Relief Valve - Proportional", Size: '9/16"' };
    expect(pp.rows.filter((r) => isPickedRow(pp, r, sel)).map((r) => r.partNumber)).toEqual(["RV20PPS09"]);
  });

  it("a model page finds its family from the model's own specs", () => {
    const d = seriesDetailsFor("spc-ctrl-75k", { SKU: "RV20FAS04-1", "Valve Type": "Relief Valve - Field Adjustable" })?.dimensions;
    expect(modelSizes(d, "rv20fas04-1")?.row.size?.dims.A).toBe("49.5");
  });
});

describe("series details: safety head and rupture disc", () => {
  const sh = seriesDetailsFor("acc-ultra-150k", { Type: "Safety Head" })!;
  const rd = seriesDetailsFor("acc-ultra-150k", { Type: "Rupture Disc" })!;

  it("other fitting accessories, or none picked, have no details", () => {
    expect(seriesDetailsFor("acc-ultra-150k")).toBeUndefined();
    expect(seriesDetailsFor("acc-ultra-150k", { Type: "Gland" })).toBeUndefined();
  });

  it("has the five safety heads we sell, with HIFLUX's inlet ports and sizes", () => {
    const rows = sh.dimensions!.rows;
    expect(rows.map((r) => r.partNumber)).toEqual(["SH15S04", "SH15S06", "SH60S04", "SH60S06", "SH60S09"]);
    expect(rows.map((r) => r.size?.port)).toEqual(["H1504", "H1506", "H6004", "H6006", "H6009"]);
    expect(rows.every((r) => r.size?.outlet === '3/8" NPT')).toBe(true);
    expect(rows.find((r) => r.partNumber === "SH60S09")?.size?.dims).toEqual({ A: "84.5", HEX: "36" });
  });

  it("each part number is built from its pressure and tube size codes", () => {
    const tubeCode: Record<string, string> = { '1/4"': "04", '3/8"': "06", '9/16"': "09" };
    for (const r of sh.dimensions!.rows) expect(r.partNumber).toBe(`SH${r.match["Pressure Rating"].slice(0, 2)}S${tubeCode[r.match["Tube Size"]]}`);
  });

  it("the size picks the model", () => {
    const sel = { Type: "Safety Head", "Pressure Rating": "60,000 psi", "Tube Size": '3/8"' };
    expect(sh.dimensions!.rows.filter((r) => isPickedRow(sh.dimensions!, r, sel)).map((r) => r.partNumber)).toEqual(["SH60S06"]);
  });

  it("rupture disc: the same six parts, its burst pressures and questions", () => {
    const d = rd.structure!.drawings[0];
    expect(d.parts.map((p) => p.name)).toEqual(sh.structure!.drawings[0].parts.map((p) => p.name));
    const how = Array.isArray(d.handle) ? d.handle[0] : d.handle!;
    expect(how.steps).toHaveLength(3);
    expect(how.text).toMatch(/±10%/);
    const qs = rd.faq!.items.map((f) => f.q);
    expect(new Set(qs).size).toBe(qs.length);
    expect(rd.faq!.items.find((f) => f.icon === "certificate")!.a).toMatch(/on request/i);
  });
});
