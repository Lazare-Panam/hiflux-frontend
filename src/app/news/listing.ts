/**
 * How the /news page sorts and describes posts: the three sections (and
 * which posts go in each), plus small helpers for dates, reading time and
 * how a cover photo is shown. No layout here.
 */
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import { blogs } from "./data/blogs";

/** One blog post, as listed in data/blogs.ts. */
export type Blog = (typeof blogs)[number];

// Sections on the page, in order. Each post goes in the first section whose
// test matches its category.
export const SECTIONS: {
  id: string;
  title: string;
  text: string;
  short: string;
  Icon: typeof MenuBookOutlinedIcon;
  match: (category: string) => boolean;
}[] = [
  {
    id: "technical-guides",
    title: "Technical guides",
    text: "How to choose, specify and assemble high-pressure valves, fittings and regulators.",
    short: "Choosing, specifying and assembling components",
    Icon: MenuBookOutlinedIcon,
    match: (c) => c !== "Applications" && c !== "Industry News",
  },
  {
    id: "application-guides",
    title: "Application guides",
    text: "The duties, what to specify and the HIFLUX components we recommend, by industry.",
    short: "What to specify, industry by industry",
    Icon: FactoryOutlinedIcon,
    match: (c) => c === "Applications",
  },
  {
    id: "company-news",
    title: "Company news",
    text: "Hiflux UK news, memberships and announcements.",
    short: "Memberships and announcements",
    Icon: CampaignOutlinedIcon,
    match: (c) => c === "Industry News",
  },
];

export const time = (d: string) => new Date(d).getTime() || 0;

// "September 21, 2026" -> "21.09.2026"
export const ukDate = (d: string) => {
  const t = new Date(d);
  return Number.isNaN(t.getTime())
    ? d
    : `${String(t.getDate()).padStart(2, "0")}.${String(t.getMonth() + 1).padStart(2, "0")}.${t.getFullYear()}`;
};

// Reading time at about 200 words a minute.
export const readMinutes = (b: Blog) => {
  const words = [
    b.excerpt,
    ...b.sections.map((x) => `${x.heading ?? ""} ${x.body}`),
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

// Blog covers and application photos fill their box; anything else shows whole.
export const isCutout = (b: Blog) =>
  !b.heroImage.startsWith("https://pblol2.blob.core.windows.net/hiflux/News/covers/") && !b.heroImage.startsWith("https://pblol2.blob.core.windows.net/hiflux/application/");

/** A section with the posts that belong in it. */
export type NewsSection = (typeof SECTIONS)[number] & { posts: Blog[] };
