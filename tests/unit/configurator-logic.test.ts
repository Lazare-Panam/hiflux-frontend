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
  typeNotes,
  typePhoto,
  typeImagesByCode,
  typePhotoNote,
  photoPalette,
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
  it("spans set ranges from the lowest to the highest", () => {
    expect(tidyPsi("3,000 – 11,000 psi – 45,000 – 60,000 psi")).toBe("3,000 – 60,000 psi");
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

describe("body type notes and photos", () => {
  const types = {
    option: "Body Type",
    items: [
      { value: "Straight", code: "-S", description: "Inlet and outlet in line.", image: "straight.jpg" },
      { value: "Angle", code: "-A", description: "Flow turns 90°.", image: "angle.jpg", imageRating: "60000psi", flowImage: "angle-flow.webp" },
    ],
  };

  it("keys each type's code and description by option and value", () => {
    expect(typeNotes(types)).toEqual({
      "Body Type": { Straight: { code: "-S", text: "Inlet and outlet in line." }, Angle: { code: "-A", text: "Flow turns 90°.", image: "angle-flow.webp" } },
    });
    expect(typeNotes(undefined)).toEqual({});
  });

  it("shows the picked type's photo, and none before a pick", () => {
    expect(typePhoto(types, { "Body Type": "Angle" })).toBe("angle.jpg");
    expect(typePhoto(types, {})).toBeUndefined();
    expect(typePhoto(types, { "Body Type": "Unknown" })).toBeUndefined();
    expect(typePhoto(undefined, { "Body Type": "Angle" })).toBeUndefined();
  });

  it("maps flow-pattern images by part-number code, skipping types without one", () => {
    expect(typeImagesByCode(types)).toEqual({ "-A": "angle-flow.webp" });
    expect(typeImagesByCode(undefined)).toEqual({});
  });

  it("notes when the type's photo is a different rating from the one chosen", () => {
    expect(typePhotoNote(types, { "Body Type": "Angle", "Pressure Rating": "10000psi" }, "Pressure Rating")).toBe("Photo shows the 60,000 psi model; yours is 10,000 psi.");
    expect(typePhotoNote(types, { "Body Type": "Angle", "Pressure Rating": "60000psi" }, "Pressure Rating")).toBeUndefined();
    const ball = { option: "Finish", items: [{ value: "Standard", code: "-S", description: "", image: "", imageRating: "20,000 psi", imageModel: "BV2003S04, tube ports" }] };
    expect(typePhotoNote(ball, { Finish: "Standard", "Pressure Rating": "15,000 psi" }, "Pressure Rating")).toBe("Photo shows BV2003S04, tube ports, 20,000 psi; yours is 15,000 psi.");
    expect(typePhotoNote(types, { "Body Type": "Angle" }, "Pressure Rating")).toBeUndefined();
    expect(typePhotoNote(types, { "Body Type": "Straight", "Pressure Rating": "10000psi" }, "Pressure Rating")).toBeUndefined();
  });
});

describe("photo backdrop colour", () => {
  const order = ["Straight", "Angle", "3-Way 1", "3-Way 2", "3-Way Stems"];
  it("gives each body type its own colour in the studio order, the same every time", () => {
    expect(order.map((v) => photoPalette(order, v))).toEqual(["blue", "green", "warm", "lavender", "blue"]);
    expect(photoPalette(order, "Angle")).toBe(photoPalette(order, "Angle"));
  });
  it("uses the first colour when no type is picked or it is unknown", () => {
    expect(photoPalette(order, undefined)).toBe("blue");
    expect(photoPalette(order, "Other")).toBe("blue");
  });
});
