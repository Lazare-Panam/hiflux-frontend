import { describe, it, expect } from "vitest";
import { modelPhoto } from "@/app/products/components/3-series/details/dimensionsLogic";
import type { Dimensions } from "@/app/products/data/seriesDetails";

const dims = {
  title: "Dimensions",
  tabOption: "Body Type",
  tabs: [{ value: "Straight", label: "Straight" }, { value: "Angle", label: "Angle" }],
  filterOption: "Pressure Rating",
  sizeOption: "Tube Size",
  legend: [],
  notes: [],
  drawings: {},
  photos: { a10: "angle-10k.jpg", a60: "angle-60k.jpg" },
  rows: [
    { partNumber: "NV10VS04-A", match: { "Body Type": "Angle", "Pressure Rating": "10000psi", "Tube Size": '1/4"' }, photo: "a10" },
    { partNumber: "NV60VS04-A", match: { "Body Type": "Angle", "Pressure Rating": "60000psi", "Tube Size": '1/4"' }, photo: "a60" },
  ],
} as Dimensions;

describe("modelPhoto", () => {
  it("follows the body type and the pressure", () => {
    expect(modelPhoto(dims, { "Body Type": "Angle", "Pressure Rating": "10000psi" })).toBe("angle-10k.jpg");
    expect(modelPhoto(dims, { "Body Type": "Angle", "Pressure Rating": "60000psi" })).toBe("angle-60k.jpg");
  });

  it("fills a missing choice the way the Dimensions tab does", () => {
    expect(modelPhoto(dims, { "Body Type": "Angle" })).toBe("angle-10k.jpg");
    expect(modelPhoto({ ...dims, start: { "Body Type": "Angle", "Pressure Rating": "60000psi" } }, {})).toBe("angle-60k.jpg");
  });

  it("is undefined when the model has no photo", () => {
    expect(modelPhoto(dims, { "Body Type": "Straight", "Pressure Rating": "10000psi" })).toBeUndefined();
    expect(modelPhoto(undefined, { "Body Type": "Angle", "Pressure Rating": "10000psi" })).toBeUndefined();
  });

  it("uses the chosen size's photo only, never another size's", () => {
    expect(modelPhoto(dims, { "Body Type": "Angle", "Pressure Rating": "10000psi", "Tube Size": '1/2"' })).toBeUndefined();
    expect(modelPhoto(dims, { "Body Type": "Angle", "Pressure Rating": "10000psi", "Tube Size": '1/4"' })).toBe("angle-10k.jpg");
  });
});
