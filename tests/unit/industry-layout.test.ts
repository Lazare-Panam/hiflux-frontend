import { describe, expect, it } from "vitest";
import { industryLayout } from "@/app/products/components/2-category/new-design/sections/industryLayout";

describe("industryLayout", () => {
  it("keeps the valves layout for five: one large photo and a 2 x 2 block", () => {
    const l = industryLayout(5);
    expect(l.columns).toEqual({ xs: "1fr", sm: "repeat(2, 1fr)", lg: "1.4fr 1fr 1fr" });
    expect(l.first).toEqual({ gridColumn: { sm: "span 2", lg: "auto" }, gridRow: { lg: "span 2" } });
    expect(l.rowHeight).toBe(280);
    expect(l.featureFirst).toBe(true);
  });

  it("puts two side by side, the same size and a little taller", () => {
    const l = industryLayout(2);
    expect(l.columns.lg).toBe("repeat(2, 1fr)");
    expect(l.first).toBeNull();
    expect(l.featureFirst).toBe(false);
    expect(l.rowHeight).toBe(340);
  });

  it("shows one as a single wide photo", () => {
    expect(industryLayout(1).columns).toEqual({ xs: "1fr", sm: "1fr", lg: "1fr" });
    expect(industryLayout(0).columns.lg).toBe("1fr");
  });

  it("features the first of three, with two stacked beside it", () => {
    const l = industryLayout(3);
    expect(l.columns.lg).toBe("1.4fr 1fr");
    expect(l.first?.gridRow).toEqual({ lg: "span 2" });
  });

  it("makes four a 2 x 2 grid", () => {
    expect(industryLayout(4).columns.lg).toBe("repeat(2, 1fr)");
    expect(industryLayout(4).first).toBeNull();
  });

  it("uses rows of three from six up, spanning the first on tablets when odd", () => {
    expect(industryLayout(6).columns.lg).toBe("repeat(3, 1fr)");
    expect(industryLayout(6).first).toBeNull();
    expect(industryLayout(7).first).toEqual({ gridColumn: { sm: "span 2", lg: "auto" } });
  });
});
