import { describe, expect, it } from "vitest";
import { seriesDetailsFor } from "@/app/products/data/seriesDetails";
import { dimensionsView, isPickedRow, legendApplies, modelSizes, selectionKey, valueLabel } from "@/app/products/components/3-series/details/dimensionsLogic";

// Every series with a part number guide: the example must be made of its
// segments' codes, and each segment's code must be one of its options.
const SERIES = ["ndl-ultra-100k", "chk-ultra-100k", "ball-med-20k"];

describe("series details: part number guide", () => {
  for (const id of SERIES) {
    const guide = seriesDetailsFor(id)?.partNumber;
    it(`${id} has a guide`, () => expect(guide).toBeDefined());
    if (!guide) continue;
    it(`${id}: example is the segments' codes joined`, () => {
      expect(guide.segments.map((s) => s.code).join("")).toBe(guide.example);
    });
    it(`${id}: each code is one of its options, with no repeats`, () => {
      for (const s of guide.segments) {
        const codes = s.options.map((o) => o.code);
        expect(codes).toContain(s.code);
        expect(new Set(codes).size).toBe(codes.length);
      }
    });
  }
  it("unknown series has no details", () => expect(seriesDetailsFor("no-such-series")).toBeUndefined());
});

describe("series details: type cards", () => {
  it("ndl-ultra-100k: each card's code is a Body option of the part number guide", () => {
    const d = seriesDetailsFor("ndl-ultra-100k");
    const bodyCodes = d?.partNumber?.segments.find((s) => s.label === "Body")?.options.map((o) => o.code) ?? [];
    for (const t of d?.types?.items ?? []) expect(bodyCodes).toContain(t.code);
    expect(d?.types?.items.length).toBe(bodyCodes.length);
  });
});

describe.each(SERIES)("series details: %s dimensions", (id) => {
  const d = seriesDetailsFor(id)?.dimensions;
  it("has dimensions", () => expect(d).toBeDefined());
  if (!d) return;
  it("every model is listed once", () => {
    const ids = d.rows.map((r) => r.partNumber);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("every drawing a row uses exists, and rows with sizes have one", () => {
    for (const r of d.rows) {
      if (r.size) expect(r.drawing).toBeDefined();
      if (r.drawing) expect(d.drawings[r.drawing]).toBeDefined();
    }
  });
  it("every row has a tab, a filter value and a size value", () => {
    const tabs = d.tabs.map((t) => t.value);
    for (const r of d.rows) {
      expect(tabs).toContain(r.match[d.tabOption]);
      expect(r.match[d.filterOption]).toBeTruthy();
      expect(r.match[d.sizeOption]).toBeTruthy();
    }
  });
  it("every photo a row uses exists", () => {
    for (const r of d.rows) if (r.photo) expect(d.photos?.[r.photo], r.partNumber).toBeDefined();
  });
});

describe("series details: part numbers match their type", () => {
  it("ndl-ultra-100k: each part number's body code matches its body type", () => {
    const d = seriesDetailsFor("ndl-ultra-100k")!.dimensions!;
    const codeOf = Object.fromEntries((seriesDetailsFor("ndl-ultra-100k")?.types?.items ?? []).map((t) => [t.value, t.code]));
    for (const r of d.rows) expect(r.partNumber.endsWith(codeOf[r.match[d.tabOption]])).toBe(true);
  });
  it("chk-ultra-100k: each part number's sealing code (O or B) matches its sealing type", () => {
    const d = seriesDetailsFor("chk-ultra-100k")!.dimensions!;
    const codeOf = Object.fromEntries((seriesDetailsFor("chk-ultra-100k")?.types?.items ?? []).map((t) => [t.value, t.code]));
    for (const r of d.rows) expect(r.partNumber, r.partNumber).toMatch(new RegExp(`^CV(\\d+|N)${codeOf[r.match[d.tabOption]]}S\\d{2}$`));
  });
  it("chk-ultra-100k: 100,000 psi is ball type only, as HIFLUX makes it", () => {
    const d = seriesDetailsFor("chk-ultra-100k")!.dimensions!;
    const at100k = d.rows.filter((r) => r.match["Pressure Rating"] === "100,000 psi");
    expect(at100k.length).toBeGreaterThan(0);
    expect(at100k.every((r) => r.match["Sealing Type"] === "Ball")).toBe(true);
  });
});

describe("series details: port types", () => {
  it.each(["chk-ultra-100k", "ball-med-20k"])("%s: every port code in the size table has its thread listed", (id) => {
    const d = seriesDetailsFor(id)!.dimensions!;
    const missing = d.rows.filter((r) => r.size && !d.ports?.[r.size.port]).map((r) => r.size!.port);
    expect(missing).toEqual([]);
  });
});

describe("series details: ball valve", () => {
  const d = seriesDetailsFor("ball-med-20k")!.dimensions!;
  it("each part number's suffix matches its valve type (-S 2-way, -180 3-way)", () => {
    const wrong = d.rows.filter((r) => !r.partNumber.endsWith(r.match.Finish === "Standard" ? "-S" : "-180")).map((r) => r.partNumber);
    expect(wrong).toEqual([]);
  });
  it("each orifice code (03, 05) matches its orifice size", () => {
    const wrong = d.rows.filter((r) => (/^BV(?:N|\d\d)03S/.test(r.partNumber) ? "4.8 mm" : "8 mm") !== r.match["Orifice Size"]).map((r) => r.partNumber);
    expect(wrong).toEqual([]);
  });
  it("every model has HIFLUX's 3D CAD file, named for HIFLUX's part number", () => {
    for (const r of d.rows) {
      const hiflux = r.partNumber.replace(/-S$/, "-2-90").replace(/-180$/, "-3-180");
      expect(r.cad?.step).toMatch(new RegExp(`/${hiflux}\\.zip$`));
    }
  });

  it("shows the NPT drawing for a configured NPT model, and the visitor's switch until the choices change", () => {
    const sel = { "Pressure Rating": "15,000 psi", "Tube Size": '1/4"', "Orifice Size": "4.8 mm", Finish: "Standard" };
    const v = dimensionsView(d, sel, {});
    expect(v.shown?.rows.map((r) => r.partNumber)).toContain("BVN03S04-S");
    const tube = v.groups.find((g) => g.rows.some((r) => r.partNumber === "BV2003S04-S"))!.key;
    expect(dimensionsView(d, sel, { group: tube, groupFor: selectionKey(sel) }).shown?.key).toBe(tube);
    expect(dimensionsView(d, { ...sel, "Tube Size": '3/8"' }, { group: tube, groupFor: selectionKey(sel) }).shown?.key).not.toBe(tube);
  });

  it("gives each model page its own photo, drawing row and CAD files", () => {
    const three = modelSizes(d, "bv2003s04-180")!;
    expect(three.photo).toMatch(/3-way\.jpg$/);
    expect(three.group?.rows.map((r) => r.partNumber)).toEqual(["BV2003S04-180"]);
    expect(three.row.cad?.step).toMatch(/BV2003S04-3-180\.zip$/);
    expect(modelSizes(d, "BVN03S04-S")!.photo).toMatch(/2-way\.jpg$/);
    expect(modelSizes(d, "NOT-A-MODEL")).toBeUndefined();
  });

  it("lists only a model's own letters in the key", () => {
    expect(legendApplies("B–E: Body sizes", ["A", "HEX"])).toBe(false);
    expect(legendApplies("B–E: Body sizes", ["A", "ØC"])).toBe(true);
    expect(legendApplies("G, H: Mounting holes", ["H"])).toBe(true);
    expect(legendApplies("Block: Body thickness", [], true)).toBe(true);
    expect(legendApplies("Panel Ø: Panel hole", ["Panel Ø"])).toBe(true);
  });
});

describe("series details: which dimensions are shown", () => {
  const d = seriesDetailsFor("ndl-ultra-100k")!.dimensions!;
  const ids = (rows: { partNumber: string }[]) => rows.map((r) => r.partNumber);

  it("formats pressures for the chips", () => {
    expect(valueLabel("15000psi")).toBe("15,000 psi");
    expect(valueLabel('1/4"')).toBe('1/4"');
  });

  it("starts on the series' starting model with nothing chosen", () => {
    const v = dimensionsView(d, {}, {});
    expect(v.tab).toBe("Straight");
    expect(v.filter).toBe("20000psi");
  });

  it("starts on the first tab and lowest pressure when the series sets no start", () => {
    const v = dimensionsView({ ...d, start: undefined }, {}, {});
    expect(v.tab).toBe("Straight");
    expect(v.filter).toBe("10000psi");
  });

  it("follows the configurator over the visitor's own picks", () => {
    const v = dimensionsView(d, { "Body Type": "Angle", "Pressure Rating": "30000psi" }, { tab: "Straight", filter: "60000psi" });
    expect(v.tab).toBe("Angle");
    expect(v.filter).toBe("30000psi");
  });

  it("ignores a pick the tab doesn't offer", () => {
    const v = dimensionsView(d, {}, { tab: "Straight", filter: "999psi" });
    expect(v.filter).toBe("20000psi");
  });

  it("splits tube and NPT female models into a switch, one shown at a time", () => {
    const v = dimensionsView(d, { "Body Type": "Straight", "Pressure Rating": "15000psi" }, {});
    expect(v.groups.map((g) => g.label)).toEqual(['Tube Connection, 1/8" – 3/8"', 'NPT Female Connection, 1/8" – 1/2"']);
    expect(v.shown?.key).toBe(v.groups[0].key);
    expect(ids(v.shown!.rows).every((p) => p.startsWith("NV15"))).toBe(true);
  });

  it("opens the group holding the picked size, else the visitor's choice", () => {
    const sel = { "Body Type": "Straight", "Pressure Rating": "15000psi" };
    const npt = dimensionsView(d, sel, {}).groups[1].key;
    expect(dimensionsView(d, sel, { group: npt }).shown?.key).toBe(npt);
    expect(ids(dimensionsView(d, { ...sel, "Tube Size": '1/2"' }, {}).shown!.rows)).toContain("NVNVS08-S");
  });

  it("lists models without sizes as on request, not in a table", () => {
    const v = dimensionsView(d, { "Body Type": "Straight", "Pressure Rating": "30000psi" }, {});
    expect(ids(v.onRequest)).toEqual(["NV30VS16-S"]);
    expect(v.groups.flatMap((g) => ids(g.rows))).not.toContain("NV30VS16-S");
  });

  it("marks only the NPT female models (not in the configurator yet) as not clickable", () => {
    const off = d.rows.filter((r) => r.configurable === false).map((r) => r.partNumber);
    expect(off).toHaveLength(12);
    expect(off.every((p) => p.startsWith("NVN"))).toBe(true);
  });

  it("highlights a row only once a size is chosen, and only the matching one", () => {
    const row = d.rows.find((r) => r.partNumber === "NV15VS04-S")!;
    expect(isPickedRow(d, row, { "Body Type": "Straight", "Pressure Rating": "15000psi" })).toBe(false);
    expect(isPickedRow(d, row, { "Body Type": "Straight", "Pressure Rating": "15000psi", "Tube Size": '1/4"' })).toBe(true);
    expect(isPickedRow(d, row, { "Body Type": "Angle", "Tube Size": '1/4"' })).toBe(false);
  });
});


describe.each(SERIES)("series details: %s inside the valve", (id) => {
  const details = seriesDetailsFor(id)!;
  const s = details.structure!;

  it("has one drawing per body type, using the configurator's values", () => {
    const bodies = details.types!.items.map((t) => t.value);
    expect(s.tabOption).toBe(details.types!.option);
    expect(s.drawings.map((d) => d.value)).toEqual(bodies);
  });

  it("names every part once per drawing, each with an explanation", () => {
    for (const d of s.drawings) {
      const names = d.parts.map((p) => p.name);
      expect(new Set(names).size, d.value).toBe(names.length);
      expect(d.parts.every((p) => p.text.length > 20), d.value).toBe(true);
    }
  });
});

describe.each(SERIES)("series details: %s faq", (id) => {
  const faq = seriesDetailsFor(id)!.faq!;

  it("has unique questions, each answered", () => {
    const qs = faq.items.map((f) => f.q);
    expect(new Set(qs).size).toBe(qs.length);
    expect(faq.items.every((f) => f.a.length > 30)).toBe(true);
  });

  it("follows the copy rules: no unconfirmed temperatures, certificates on request, no regulating stem", () => {
    const text = faq.items.map((f) => `${f.q} ${f.a}`).join(" ");
    expect(text).not.toMatch(/°C|°F|temperature/i);
    expect(text).not.toMatch(/regulating/i);
    expect(text).not.toMatch(/certificates? (are )?(included|supplied) with/i);
    expect(faq.items.find((f) => f.icon === "certificate")!.a).toMatch(/on request/i);
  });
});
