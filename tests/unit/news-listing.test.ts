import { describe, it, expect } from "vitest";
import { SECTIONS, ukDate, readMinutes, isCutout, time, type Blog } from "@/app/news/listing";
import { slugify } from "@/app/news/components/articleText";
import { blogs } from "@/app/news/data/blogs";

const B = "https://pblol2.blob.core.windows.net/hiflux";
const post = (o: Partial<Blog>): Blog => ({ ...blogs[0], ...o }) as Blog;
const sectionOf = (category: string) => SECTIONS.find((s) => s.match(category))?.id;

describe("news listing", () => {
  it("ukDate turns a long date into dd.mm.yyyy and leaves junk alone", () => {
    expect(ukDate("September 21, 2026")).toBe("21.09.2026");
    expect(ukDate("not a date")).toBe("not a date");
  });

  it("time gives 0 for a bad date so sorting never breaks", () => {
    expect(time("nonsense")).toBe(0);
    expect(time("2026-01-01")).toBeGreaterThan(0);
  });

  it("readMinutes is about 200 words a minute, at least 1", () => {
    expect(readMinutes(post({ excerpt: "short", sections: [] }))).toBe(1);
    const long = Array(1000).fill("word").join(" ");
    expect(readMinutes(post({ excerpt: "", sections: [{ heading: "", body: long }] } as Partial<Blog>))).toBe(5);
  });

  it("isCutout is false only for blog covers and application photos", () => {
    expect(isCutout(post({ heroImage: `${B}/News/covers/a.jpg` }))).toBe(false);
    expect(isCutout(post({ heroImage: `${B}/application/a.jpg` }))).toBe(false);
    expect(isCutout(post({ heroImage: `${B}/Products/valve.png` }))).toBe(true);
  });

  it("puts each category in the right section", () => {
    expect(sectionOf("Applications")).toBe("application-guides");
    expect(sectionOf("Industry News")).toBe("company-news");
    expect(sectionOf("Valves")).toBe("technical-guides");
  });

  it("every real post lands in a section", () => {
    for (const b of blogs) expect(sectionOf(b.category), b.slug).toBeDefined();
  });
});

describe("slugify", () => {
  it("makes heading anchors", () => {
    expect(slugify("Pressure Ratings & Sizes!")).toBe("pressure-ratings-sizes");
    expect(slugify("  --Hello World--  ")).toBe("hello-world");
  });
});
