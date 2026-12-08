import { describe, expect, it } from "vitest";
import { modelCountLabel, modelsWord, viewModelsLabel } from "@/app/products/components/shared/modelCount";

describe("viewModelsLabel", () => {
  it("says one model for a single model", () => expect(viewModelsLabel(1)).toBe("View one model"));
  it("counts two or more", () => {
    expect(viewModelsLabel(2)).toBe("View all 2 models");
    expect(viewModelsLabel(1240)).toBe("View all 1,240 models");
  });
  it("leaves out the number when there is none yet", () => expect(viewModelsLabel(0)).toBe("View all models"));
});

describe("modelCountLabel", () => {
  it("uses the singular for one", () => expect(modelCountLabel(1)).toBe("1 model"));
  it("uses the plural otherwise", () => expect(modelCountLabel(12)).toBe("12 models"));
});

describe("modelsWord", () => {
  it("is singular only for one", () => {
    expect(modelsWord(1)).toBe("model");
    expect(modelsWord(0)).toBe("models");
    expect(modelsWord(3)).toBe("models");
  });
});
