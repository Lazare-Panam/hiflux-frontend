import { describe, expect, it } from "vitest";
import { seriesDetailsFor } from "@/app/products/data/seriesDetails";
import { dimensionsView, isPickedRow, modelPhoto } from "@/app/products/components/3-series/details/dimensionsLogic";

// The five special valves we sell, each a Valve Type of the special valves
// series (spc-ctrl-75k). Sizes from HIFLUX's catalogue specialvalve_en.pdf
// pp. 32–36. The checks every family gets are in series-details.test.ts.
const of = (type: string) => seriesDetailsFor("spc-ctrl-75k", { "Valve Type": type })!;

const MODELS: Record<string, string[]> = {
  "Wellhead Gauge Valve": ["GV20VS04", "GV20VS06", "GV30VS09"],
  "Bleed Valve": ["BLV20VS04", "BLV20VS06", "BLV20VS09", "BLV30VS04", "BLV30VS06", "BLV30VS09"],
  "Double Block and Bleed Valve": ["DBBV20VS04", "DBBV20VS06", "DBBV20VS09"],
  "High Temperature Valve": ["HV20S04-S", "HV20S06-S", "HV20S09-S"],
  "Control Valve": ["CON03CS15-S", "CON03CS25-S", "CON07CS15-S"],
};

describe.each(Object.keys(MODELS))("special valves: %s", (type) => {
  const d = of(type);
  const dims = d.dimensions!;

  it("lists the models we sell, all of this valve type, each with sizes and a drawing", () => {
    expect(dims.rows.map((r) => r.partNumber)).toEqual(MODELS[type]);
    for (const r of dims.rows) {
      expect(r.match["Valve Type"]).toBe(type);
      expect(dims.drawings[r.drawing!], r.partNumber).toBeDefined();
      expect(Object.keys(r.size!.dims).length, r.partNumber).toBeGreaterThan(1);
    }
  });

  it("shows a photo of its own type and one structure drawing with parts", () => {
    expect(modelPhoto(dims, { "Valve Type": type })).toBe(Object.values(dims.photos!)[0]);
    expect(d.structure!.drawings).toHaveLength(1);
    expect(d.structure!.drawings[0].parts.length).toBeGreaterThan(5);
  });

  it("uses each picture once", () => {
    const s = d.structure!.drawings[0];
    const handles = s.handle ? [s.handle].flat().map((h) => h.src) : [];
    const pics = [...Object.values(dims.drawings).map((x) => x.src), ...Object.values(dims.photos!), s.src, ...handles];
    expect(new Set(pics).size).toBe(pics.length);
  });
});

describe("special valves: details", () => {
  it("each valve type has its own pictures", () => {
    const pics = Object.keys(MODELS).flatMap((t) => [of(t).structure!.drawings[0].src, ...Object.values(of(t).dimensions!.photos!)]);
    expect(new Set(pics).size).toBe(pics.length);
  });

  it("bleed valves aren't configurable (every one has Size 1/8\" NPT in the API) but list their tube size and outlet", () => {
    const rows = of("Bleed Valve").dimensions!.rows;
    expect(rows.every((r) => r.configurable === false && r.size?.outlet === '1/8" NPT')).toBe(true);
    expect(rows.map((r) => r.match["Inlet Tube"])).toEqual(['1/4"', '3/8"', '9/16"', '1/4"', '3/8"', '9/16"']);
  });

  it("bleed valve CAD is HIFLUX's three published files only", () => {
    const cad = Object.fromEntries(of("Bleed Valve").dimensions!.rows.filter((r) => r.cad).map((r) => [r.partNumber, r.cad]));
    expect(Object.keys(cad)).toEqual(["BLV20VS04", "BLV20VS06", "BLV20VS09"]);
    expect(cad.BLV20VS06).toEqual({ step: "https://pblol2.blob.core.windows.net/hiflux/special-valve/cad/BLV20VS06.zip" });
    for (const t of Object.keys(MODELS)) if (t !== "Bleed Valve") expect(of(t).dimensions!.rows.some((r) => r.cad)).toBe(false);
  });

  it("the double block and bleed valve's 9/16\" model has a 1/4\" vent port", () => {
    const rows = of("Double Block and Bleed Valve").dimensions!.rows;
    expect(rows.map((r) => r.size?.outlet)).toEqual(["H2004", "H2006", "H2004"]);
  });

  it("filters by pressure and picks the configured model", () => {
    const dims = of("Wellhead Gauge Valve").dimensions!;
    const sel = { "Valve Type": "Wellhead Gauge Valve", "Pressure Rating": "30,000 psi", Size: '9/16"' };
    const view = dimensionsView(dims, sel, {});
    expect(view.filters).toEqual(["20,000 psi", "30,000 psi"]);
    expect(view.shown!.rows.map((r) => r.partNumber)).toEqual(["GV30VS09"]);
    expect(isPickedRow(dims, view.shown!.rows[0], sel)).toBe(true);
  });

  it("control valves: 3,000 psi in 15A and 25A, 7,500 psi in 15A", () => {
    const dims = of("Control Valve").dimensions!;
    expect(dimensionsView(dims, { "Valve Type": "Control Valve", "Pressure Rating": "3,000 psi" }, {}).shown!.rows.map((r) => r.match.Size)).toEqual(["15A", "25A"]);
  });
});
