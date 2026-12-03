import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import {
  BLUE,
  CONTENT_MAX,
  LINE,
  PANEL_BLUE,
  outlineButtonSx,
  solidButtonSx,
  sectionFont,
} from "@/app/Landing/ui";
import { blogs } from "./data/blogs";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";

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

// Sections on the page, in order. Each post goes in the first section whose
// test matches its category.
const SECTIONS: {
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

const time = (d: string) => new Date(d).getTime() || 0;

// "September 21, 2026" -> "21.09.2026"
const ukDate = (d: string) => {
  const t = new Date(d);
  return Number.isNaN(t.getTime())
    ? d
    : `${String(t.getDate()).padStart(2, "0")}.${String(t.getMonth() + 1).padStart(2, "0")}.${t.getFullYear()}`;
};

// Reading time at about 200 words a minute.
const readMinutes = (b: (typeof blogs)[number]) => {
  const words = [
    b.excerpt,
    ...b.sections.map((x) => `${x.heading ?? ""} ${x.body}`),
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

// Blog covers and application photos fill their box; anything else shows whole.
const isCutout = (b: (typeof blogs)[number]) =>
  !b.heroImage.startsWith("https://pblol2.blob.core.windows.net/hiflux/News/covers/") && !b.heroImage.startsWith("/applications/");

// Date and reading time under a title.
function Meta({ blog }: { blog: (typeof blogs)[number] }) {
  return (
    <Box sx={{ mt: 1.25, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2, fontSize: "0.9rem", color: "text.secondary" }}>
      <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.6, fontWeight: 700, color: "text.primary" }}>
        <CalendarTodayOutlinedIcon sx={{ fontSize: 16, color: BLUE }} />
        {ukDate(blog.date)}
      </Box>
      <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.6 }}>
        <ScheduleOutlinedIcon sx={{ fontSize: 16, color: BLUE }} />
        {readMinutes(blog)} min read
      </Box>
    </Box>
  );
}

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
      {/* Hero: full-width looping film of an engineer studying technical drawings
          (Pexels, free licence), title and breadcrumb at the bottom left */}
      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          height: { xs: 380, md: "min(68vh, 640px)" },
          minHeight: { md: 460 },
          bgcolor: "#dfe6ee",
        }}
      >
        <Box
          component="video"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          poster="https://pblol2.blob.core.windows.net/hiflux/News/hero-drawings.jpg"
          src="https://pblol2.blob.core.windows.net/hiflux/News/hero-drawings.mp4"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: { xs: "72% center", md: "center 38%" } }}
        />
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,45,90,0.6) 0%, rgba(0,45,90,0.18) 40%, rgba(0,45,90,0) 62%), linear-gradient(to right, rgba(0,45,90,0.35) 0%, rgba(0,45,90,0) 45%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            maxWidth: CONTENT_MAX,
            mx: "auto",
            px: { xs: 2, md: 4 },
            pb: { xs: 2.5, md: 4 },
            color: "#fff",
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "2rem", md: "3.2rem" },
              lineHeight: 1.05,
              textShadow: "0 2px 12px rgba(0,30,60,0.35)",
            }}
          >
            Insights, guides and updates
          </Typography>
          <Typography
            sx={{
              mt: 1.25,
              color: "rgba(255,255,255,0.92)",
              fontSize: { xs: "0.98rem", md: "1.08rem" },
              lineHeight: 1.6,
              maxWidth: 620,
              textShadow: "0 1px 8px rgba(0,30,60,0.35)",
            }}
          >
            Selection guides for high-pressure valves, fittings and regulators,
            plus Hiflux UK company news.
          </Typography>
          <Box sx={{ mt: 1.5 }}>
            <PageBreadcrumbs tone="light" items={[{ label: "News" }]} />
          </Box>
        </Box>
      </Box>

      {/* Topic cards: jump down to each section */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 6, md: 9 } }}>
        <Typography sx={{ textAlign: "center", color: "text.secondary", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.14em", textTransform: "uppercase !important" }}>
          Browse by topic
        </Typography>
        <Box
          component="nav"
          aria-label="Topics"
          sx={{
            mt: 2.5,
            mx: "auto",
            maxWidth: 1240,
            display: "grid",
            gap: { xs: 1.5, md: 2.5 },
            gridTemplateColumns: { xs: "1fr", md: `repeat(${sections.length}, 1fr)` },
          }}
        >
          {sections.map(({ id, title, short, Icon, posts }) => (
            <Box
              key={id}
              component="a"
              href={`#${id}`}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: { xs: 2, md: 2.5 },
                bgcolor: "#fff",
                border: `1px solid ${LINE}`,
                borderRadius: "10px",
                color: "text.primary",
                textDecoration: "none",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
                "&:hover": { borderColor: BLUE, boxShadow: "0 10px 28px rgba(15,40,70,0.10)", transform: "translateY(-2px)" },
                "&:hover .go": { bgcolor: BLUE, color: "#fff", transform: "translateY(2px)" },
              }}
            >
              <Box sx={{ width: 52, height: 52, flexShrink: 0, borderRadius: "10px", bgcolor: PANEL_BLUE, color: BLUE, display: "grid", placeItems: "center" }}>
                <Icon sx={{ fontSize: 28 }} />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700, fontSize: "1.12rem", lineHeight: 1.2 }}>{title}</Typography>
                <Typography sx={{ mt: 0.4, color: "text.secondary", fontSize: "0.9rem", lineHeight: 1.4 }}>{short}</Typography>
                <Typography sx={{ mt: 0.6, color: BLUE, fontWeight: 600, fontSize: "0.85rem" }}>
                  {posts.length} {posts.length === 1 ? "article" : "articles"}
                </Typography>
              </Box>
              <Box className="go" sx={{ width: 36, height: 36, flexShrink: 0, borderRadius: "50%", border: `1px solid ${LINE}`, color: BLUE, display: "grid", placeItems: "center", transition: "all 0.2s ease" }}>
                <ArrowDownwardRoundedIcon sx={{ fontSize: 20 }} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Latest article, featured large; then one list per section, one row
          per post (Schwer news style): image left; title, date, excerpt and a
          Read more button right. */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 6, md: 9 } }}>
        <Box
          component="article"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.35fr 1fr" },
            borderRadius: "12px",
            overflow: "hidden",
            bgcolor: PANEL_BLUE,
            boxShadow: "0 18px 44px rgba(15,40,70,0.10)",
            "&:hover img": { transform: "scale(1.03)" },
          }}
        >
          <Box component="a" href={`/news/${latest.slug}`} tabIndex={-1} aria-hidden sx={{ position: "relative", display: "block", aspectRatio: "16 / 9", alignSelf: "center", background: isCutout(latest) ? "linear-gradient(160deg, #EAF3FB 0%, #DCEAF7 100%)" : "#E3EFFA", overflow: "hidden" }}>
            <Box
              component="img"
              src={latest.heroImage}
              alt=""
              sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: isCutout(latest) ? "contain" : "cover", p: isCutout(latest) ? 4 : 0, mixBlendMode: isCutout(latest) ? "multiply" : "normal", transition: "transform 0.6s ease" }}
            />
          </Box>
          <Box sx={{ p: { xs: 3, md: 5 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap" }}>
              <Box component="span" sx={{ px: 1.25, py: 0.4, bgcolor: BLUE, color: "#fff", borderRadius: "999px", fontWeight: 700, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase !important" }}>
                Latest
              </Box>
              <Typography component="span" sx={{ color: BLUE, fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.06em", textTransform: "uppercase !important" }}>
                {latest.category}
              </Typography>
            </Box>
            <Typography component="h2" sx={{ mt: 2, fontWeight: 700, fontSize: { xs: "1.45rem", md: "1.95rem" }, lineHeight: 1.18 }}>
              <Box component="a" href={`/news/${latest.slug}`} sx={{ color: "text.primary", textDecoration: "none", "&:hover": { color: BLUE } }}>
                {latest.title}
              </Box>
            </Typography>
            <Meta blog={latest} />
            <Typography sx={{ mt: 1.75, color: "text.secondary", fontSize: "1rem", lineHeight: 1.7, display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {latest.excerpt}
            </Typography>
            <Box sx={{ mt: 3 }}>
              <Box component="a" href={`/news/${latest.slug}`} sx={{ ...solidButtonSx, "&:hover .go": { transform: "translateX(4px)" } }}>
                <ArrowForwardIcon className="go" sx={{ fontSize: 18, transition: "transform 0.2s ease" }} />
                Read the article
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Sections (Schwer news style): a centred title, then a wide framed
          panel with a small header and generous rows: image left, text right. */}
      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 }, pt: { xs: 7, md: 12 }, pb: { xs: 8, md: 12 }, display: "grid", gap: { xs: 8, md: 12 } }}>
        {sections.map((sec) => (
          <Box key={sec.id} id={sec.id} component="section" sx={{ scrollMarginTop: 110 }}>
            <Typography component="h2" sx={{ textAlign: "center", fontWeight: 500, fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.15 }}>
              {sec.title}
            </Typography>
            <Typography sx={{ mt: 1, textAlign: "center", color: "text.secondary", fontSize: { xs: "0.95rem", md: "1rem" } }}>
              {sec.text}
            </Typography>

            <Box sx={{ mt: { xs: 3.5, md: 5 }, border: `1px solid ${LINE}`, borderRadius: "4px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, px: { xs: 2, md: 3 }, py: { xs: 1.75, md: 2.25 } }}>
                <Box aria-hidden sx={{ width: 14, height: 2, bgcolor: "text.primary" }} />
                <Typography sx={{ fontWeight: 700, fontSize: { xs: "1rem", md: "1.1rem" } }}>
                  {sec.posts.length} {sec.posts.length === 1 ? "article" : "articles"}
                </Typography>
              </Box>

              <Box sx={{ px: { xs: 2, md: 6, lg: 10 }, pb: { xs: 3, md: 6 } }}>
                {sec.posts.map((blog) => {
                  const cutout = isCutout(blog);
                  const href = `/news/${blog.slug}`;
                  return (
                    <Box
                      key={blog.slug}
                      component="article"
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 500px) minmax(0, 660px)" },
                        justifyContent: "space-between",
                        columnGap: { md: 8, lg: 16 },
                        rowGap: 2.5,
                        alignItems: "center",
                        py: { xs: 3, md: 4.5 },
                        "&:hover img": { transform: "scale(1.04)" },
                        "&:hover .title": { color: BLUE },
                        "&:hover .go": { transform: "translateX(4px)" },
                      }}
                    >
                      <Box
                        component="a"
                        href={href}
                        tabIndex={-1}
                        aria-hidden
                        sx={{
                          position: "relative",
                          display: "block",
                          aspectRatio: "16 / 9",
                          borderRadius: "8px",
                          overflow: "hidden",
                          background: cutout ? "linear-gradient(160deg, #EAF3FB 0%, #DCEAF7 100%)" : "#E3EFFA",
                        }}
                      >
                        <Box
                          component="img"
                          src={blog.heroImage}
                          alt=""
                          loading="lazy"
                          sx={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: cutout ? "contain" : "cover",
                            p: cutout ? 1.5 : 0,
                            mixBlendMode: cutout ? "multiply" : "normal",
                            transition: "transform 0.6s ease",
                          }}
                        />
                      </Box>

                      <Box sx={{ minWidth: 0 }}>
                        <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: "1.2rem", md: "1.4rem" }, lineHeight: 1.25 }}>
                          <Box component="a" href={href} className="title" sx={{ color: "text.primary", textDecoration: "none", transition: "color 0.2s ease" }}>
                            {blog.title}
                          </Box>
                        </Typography>
                        <Meta blog={blog} />
                        <Typography
                          sx={{
                            mt: 1.75,
                            color: "text.primary",
                            fontSize: { xs: "0.98rem", md: "1.02rem" },
                            lineHeight: 1.65,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {blog.excerpt}
                        </Typography>
                        <Box
                          component="a"
                          href={href}
                          aria-label={`Read more: ${blog.title}`}
                          sx={{ ...outlineButtonSx, mt: 2.5 }}
                        >
                          <ArrowForwardIcon className="go" sx={{ fontSize: 18, transition: "transform 0.2s ease" }} />
                          Read more
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
