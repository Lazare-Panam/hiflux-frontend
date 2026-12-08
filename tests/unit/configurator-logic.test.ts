import { describe, it, expect } from "vitest";
import type { ConfiguratorOption, SeriesCategory } from "@/api/useSeriesCatalog";
import {
  choicesFromQuery,
  toggleChoice,
  optionRange,
  specStats,
  technicalAttributes,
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
