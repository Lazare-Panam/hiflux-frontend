/**
 * /news: hero film, topic cards, the latest post featured large, then one
 * list per section. Which posts go in which section is decided in
 * listing.ts; the posts themselves are in data/blogs.ts.
 */
import type { Metadata } from "next";
import { Box } from "@mui/material";
import { sectionFont } from "@/app/Common/ui";
import { blogs } from "./data/blogs";
import { SECTIONS, time } from "./listing";
import NewsHero from "./components/NewsHero";
import TopicCards from "./components/TopicCards";
import LatestArticle from "./components/LatestArticle";
import NewsSections from "./components/NewsSections";

const NEWS_TITLE = "High-Pressure Valve News & Technical Guides | Hiflux UK";
const NEWS_DESCRIPTION =
  "Technical guides on high-pressure cone and thread fittings, check valves and regulators, plus Hiflux UK company news.";
const NEWS_URL = "https://www.hiflux.uk.com/news";

// Own canonical and social tags (previously inherited the homepage's og:url and copy).
export const metadata: Metadata = {
  title: NEWS_TITLE,
  description: NEWS_DESCRIPTION,
  alternates: { canonical: NEWS_URL },
  openGraph: {
    type: "website",
    siteName: "Hiflux UK",
    title: NEWS_TITLE,
    description: NEWS_DESCRIPTION,
    url: NEWS_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: NEWS_TITLE,
    description: NEWS_DESCRIPTION,
  },
};

export default function NewsPage() {
  // Newest first within each section.
  const sorted = [...blogs].sort((a, b) => time(b.date) - time(a.date));
  // The newest post is featured at the top, so it is left out of its section.
  const [latest, ...rest] = sorted;
  const sections = SECTIONS.map((sec) => ({
    ...sec,
    posts: rest.filter((b) => sec.match(b.category)),
  })).filter((sec) => sec.posts.length);

  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff", minHeight: "100vh" }}>
      <NewsHero />

      {/* Topic cards: jump down to each section */}
      <TopicCards sections={sections} />

      {/* Latest article, featured large */}
      <LatestArticle latest={latest} />

      {/* One list per section */}
      <NewsSections sections={sections} />
    </Box>
  );
}
