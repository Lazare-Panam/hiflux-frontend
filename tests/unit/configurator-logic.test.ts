import { describe, it, expect } from "vitest";
import type { ConfiguratorOption, SeriesCategory } from "@/api/useSeriesCatalog";
import {
  choicesFromQuery,
  shownSelection,
  toggleChoice,
  optionRange,
  specStats,
  tidyPsi,
  technicalAttributes,
  quoteHref,
} from "@/app/products/components/3-series/configurator/configuratorLogic";

const opt = (name: string, values: string[]): ConfiguratorOption => ({
  filterId: name.length,
  name,
  sortOrder: 0,
  values: values.map((value) => ({ value, available: true })),
});
const category = (o: Partial<SeriesCategory> = {}): SeriesCategory => ({
  categoryId: 1, name: "Needle Valve", keyFeatures: [], certificates: [], ...o,
});

describe("choicesFromQuery", () => {
  it("reads opt.* keys and ignores tracking parameters", () => {
    expect(choicesFromQuery("opt.Valve+Type=Bleed+Valve&utm_source=x&gclid=1")).toEqual({ "Valve Type": "Bleed Valve" });
  });
  it("gives nothing for an empty query", () => {
    expect(choicesFromQuery("")).toEqual({});
  });
});

describe("toggleChoice", () => {
  it("picks a value", () => {
    expect(toggleChoice({}, "Size", "1/4")).toEqual({ Size: "1/4" });
  });
  it("replaces another value of the same option", () => {
    expect(toggleChoice({ Size: "1/4" }, "Size", "3/8")).toEqual({ Size: "3/8" });
  });
  it("clicking the chosen value again clears it, leaving the others", () => {
    expect(toggleChoice({ Size: "1/4", Seal: "PTFE" }, "Size", "1/4")).toEqual({ Seal: "PTFE" });
  });
});

describe("optionRange", () => {
  const options = [opt("Pressure Rating", ["60,000 psi"]), opt("Tube Size", ['1/4"', '9/16"', '3/8"'])];
  it("shows one value as itself", () => {
    expect(optionRange(options, "pressure rating")).toBe("60,000 psi");
  });
  it("shows first to last of the sorted values", () => {
    expect(optionRange(options, "Tube Size")).toBe('1/4" – 9/16"');
  });
  it("is null when the series has no such option", () => {
    expect(optionRange(options, "Seat")).toBeNull();
  });
});

describe("tidyPsi", () => {
  it("writes a psi range once, with thousands separators", () => {
    expect(tidyPsi("10000psi – 150000psi")).toBe("10,000 – 150,000 psi");
    expect(tidyPsi("60,000 psi")).toBe("60,000 psi");
  });
  it("leaves other text and null alone", () => {
    expect(tidyPsi('1/8" – 1"')).toBe('1/8" – 1"');
    expect(tidyPsi(null)).toBeNull();
  });
});

describe("specStats and technicalAttributes", () => {
  const options = [opt("Pressure Rating", ["60,000 psi"])];
  it("only keeps boxes that have a value", () => {
    expect(specStats(category({ bodyMaterial: "316 SS" }), options)).toEqual([
      ["Pressure", "60,000 psi"],
      ["Body", "316 SS"],
    ]);
  });
  it("lists series facts first, then every option", () => {
    expect(technicalAttributes(category({ design: "Rising stem", approvals: null }), options)).toEqual([
      ["Design", "Rising stem"],
      ["Pressure Rating", "60,000 psi"],
    ]);
  });
});

describe("shownSelection", () => {
  const withAvailable = (name: string, values: [string, boolean][]): ConfiguratorOption => ({
    ...opt(name, []),
    values: values.map(([value, available]) => ({ value, available })),
  });
  const options = [
    withAvailable("Pressure Rating", [["15000psi", false], ["150000psi", true]]),
    withAvailable("Stem", [["Vee", true]]),
    withAvailable("Tube Size", [['1/4"', false], ['3/8"', true]]),
    withAvailable("Body Type", [["Straight", true], ["3-Way 2 Stem", true]]),
  ];

  it("adds options left with one possible value", () => {
    expect(shownSelection(options, { "Pressure Rating": "150000psi" })).toEqual({
      "Pressure Rating": "150000psi",
      Stem: "Vee",
      "Tube Size": '3/8"',
    });
  });

  it("never overrides the visitor's own pick", () => {
    expect(shownSelection(options, { "Tube Size": '1/4"' })["Tube Size"]).toBe('1/4"');
  });

  it("leaves options with several possible values open", () => {
    expect(shownSelection(options, {})["Body Type"]).toBeUndefined();
  });
});

describe("quoteHref", () => {
  const read = (href: string) => new URLSearchParams(href.split("?")[1]);

  it("fills the part number and the full specification for a finished model", () => {
    const href = quoteHref("Ultra High Pressure Needle Valves", "NV10VS08-T", { "Pressure Rating": "10000psi", "Tube Size": '1/2"' });
    expect(href.startsWith("/contact?")).toBe(true);
    const q = read(href);
    expect(q.get("part")).toBe("NV10VS08-T");
    expect(q.get("spec")).toContain("Please quote NV10VS08-T (Ultra High Pressure Needle Valves).");
    expect(q.get("spec")).toContain('Specification: Pressure Rating: 10000psi, Tube Size: 1/2".');
    expect(q.get("spec")).toContain("Quantity: ");
  });

  it("uses the series name while no model is finished", () => {
    const q = read(quoteHref("Needle Valves", null, {}));
    expect(q.get("part")).toBe("Needle Valves");
    expect(q.get("spec")).not.toContain("Specification");
  });
});
