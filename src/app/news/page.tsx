import type { Metadata } from "next";
import { Box, Container, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import {
  BLUE,
  LINE,
  RADIUS,
  outlineButtonSx,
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
  match: (category: string) => boolean;
}[] = [
  {
    id: "technical-guides",
    title: "Technical guides",
    text: "How to choose, specify and assemble high-pressure valves, fittings and regulators.",
    match: (c) => c !== "Applications" && c !== "Industry News",
  },
  {
    id: "application-guides",
    title: "Application guides",
    text: "The duties, what to specify and the HIFLUX components we recommend, by industry.",
    match: (c) => c === "Applications",
  },
  {
    id: "company-news",
    title: "Company news",
    text: "Hiflux UK news, memberships and announcements.",
    match: (c) => c === "Industry News",
  },
];

const time = (d: string) => new Date(d).getTime() || 0;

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

export default function NewsPage() {
  // Newest first within each section.
  const sorted = [...blogs].sort((a, b) => time(b.date) - time(a.date));
  const sections = SECTIONS.map((sec) => ({
    ...sec,
    posts: sorted.filter((b) => sec.match(b.category)),
  })).filter((sec) => sec.posts.length);

  return (
    <Box sx={{ ...sectionFont, bgcolor: "#fff", minHeight: "100vh" }}>
      {/* Hero */}
      <Box
        component="section"
        sx={{
          color: "#fff",
          py: { xs: 7, md: 10 },
          // Original hero photo, kept by request.
          background: `linear-gradient(to right, rgba(0,58,110,0.88) 0%, rgba(0,83,155,0.55) 60%, rgba(0,114,188,0.25) 100%), url("https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=90") center / cover`,
        }}
      >
        <Container maxWidth="lg">
          <PageBreadcrumbs items={[{ label: "News" }]} />
          <Typography
            sx={{
              color: "rgba(255,255,255,0.75)",
              letterSpacing: "0.2em",
              fontSize: "0.74rem",
              fontWeight: 800,
              textTransform: "uppercase !important",
            }}
          >
            News & blogs
          </Typography>
          <Typography
            component="h1"
            sx={{
              mt: 1.25,
              fontSize: { xs: "2.1rem", md: "3rem" },
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 720,
            }}
          >
            Insights, guides and updates
          </Typography>
          <Typography
            sx={{
              mt: 2,
              color: "rgba(255,255,255,0.85)",
              fontSize: { xs: "1rem", md: "1.08rem" },
              lineHeight: 1.75,
              maxWidth: 620,
            }}
          >
            Selection guides for high-pressure valves, fittings and regulators,
            plus Hiflux UK company news.
          </Typography>
        </Container>
      </Box>

      {/* Intro (Schwer "News and Updates") */}
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 9 } }}>
        <Typography
          component="h2"
          sx={{
            color: BLUE,
            fontWeight: 700,
            fontSize: { xs: "1.7rem", md: "2.2rem" },
            lineHeight: 1.15,
          }}
        >
          News and updates
        </Typography>
        <Typography
          sx={{
            mt: 1.5,
            color: "text.primary",
            fontSize: { xs: "1rem", md: "1.12rem" },
            lineHeight: 1.7,
            maxWidth: 1000,
          }}
        >
          Technical guides, application guides and company news from Hiflux UK.
          Whether you are choosing a fitting system, specifying a regulator or
          working out what a hydrogen, wellhead or research duty needs, start
          here, and contact our team if you need help with your application.
        </Typography>
        <Box
          aria-hidden
          sx={{ mt: 2.5, width: 64, height: 3, bgcolor: BLUE }}
        />

        {/* Jump links */}
        <Box
          component="nav"
          aria-label="Sections"
          sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 4 }}
        >
          {sections.map((sec) => (
            <Box
              key={sec.id}
              component="a"
              href={`#${sec.id}`}
              sx={{ ...outlineButtonSx, py: 0.8, fontSize: "0.92rem" }}
            >
              {sec.title} ({sec.posts.length})
            </Box>
          ))}
        </Box>
      </Container>

      {/* One list per section, one row per post (Panam blog list style):
          big number, category and reading time, title, excerpt, image right. */}
      <Container
        maxWidth="lg"
        sx={{ py: { xs: 6, md: 9 }, display: "grid", gap: { xs: 6, md: 9 } }}
      >
        {sections.map((sec) => (
          <Box
            key={sec.id}
            id={sec.id}
            component="section"
            sx={{ scrollMarginTop: 110 }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 2,
                pb: 1.5,
                borderBottom: "2px solid",
                borderColor: "text.primary",
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.5rem", md: "1.9rem" },
                }}
              >
                {sec.title}
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  fontSize: "0.92rem",
                  display: { xs: "none", sm: "block" },
                }}
              >
                {sec.text}
              </Typography>
            </Box>
            {sec.posts.map((blog, n) => {
              // Real photos fill the box; drawings, banners and product cut-outs show whole.
              const cutout = !blog.heroImage.startsWith("/applications/");
              return (
                <Box
                  key={blog.slug}
                  component="a"
                  href={`/news/${blog.slug}`}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "96px 1fr 260px" },
                    gap: { xs: 2, md: 3.5 },
                    alignItems: "center",
                    px: { xs: 1.5, md: 2 },
                    py: { xs: 2.5, md: 3 },
                    borderBottom: `1px solid ${LINE}`,
                    borderRadius: RADIUS,
                    textDecoration: "none",
                    color: "inherit",
                    transition: "background-color 0.25s ease",
                    "& .num": {
                      color: "transparent",
                      WebkitTextStroke: "1.5px #C9D6E3",
                      transition:
                        "color 0.25s ease, -webkit-text-stroke-color 0.25s ease",
                    },
                    "& .go": { transition: "transform 0.2s ease" },
                    "&:hover": { bgcolor: "#F3F7FB" },
                    "&:hover .num": {
                      color: BLUE,
                      WebkitTextStrokeColor: BLUE,
                    },
                    "&:hover .more": { color: BLUE },
                    "&:hover .go": { transform: "translateX(4px)" },
                    "&:hover img": { transform: "scale(1.04)" },
                  }}
                >
                  <Typography
                    className="num"
                    aria-hidden
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontWeight: 700,
                      fontSize: "4rem",
                      lineHeight: 1,
                      fontFamily: "inherit",
                    }}
                  >
                    {String(n + 1).padStart(2, "0")}
                  </Typography>

                  <Box sx={{ order: { xs: 2, md: 0 }, minWidth: 0 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 1.25,
                        color: "text.secondary",
                        fontSize: "0.85rem",
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          px: 1,
                          py: 0.35,
                          bgcolor: "#E3EFFA",
                          color: "#00539B",
                          borderRadius: RADIUS,
                          fontWeight: 700,
                          fontSize: "0.72rem",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase !important",
                        }}
                      >
                        {blog.category}
                      </Box>
                      <span>{blog.date}</span>
                      <span>·</span>
                      <Box
                        component="span"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.5,
                        }}
                      >
                        <ScheduleOutlinedIcon sx={{ fontSize: 15 }} />
                        {readMinutes(blog)} min read
                      </Box>
                    </Box>
                    <Typography
                      component="h3"
                      sx={{
                        mt: 1,
                        fontWeight: 700,
                        fontSize: { xs: "1.15rem", md: "1.35rem" },
                        lineHeight: 1.25,
                        color: "text.primary",
                      }}
                    >
                      {blog.title}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 1,
                        color: "text.secondary",
                        fontSize: "0.97rem",
                        lineHeight: 1.6,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {blog.excerpt}
                    </Typography>
                    <Box
                      className="more"
                      sx={{
                        mt: 1.5,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.75,
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: "text.primary",
                        transition: "color 0.2s ease",
                      }}
                    >
                      Read article
                      <ArrowForwardIcon className="go" sx={{ fontSize: 18 }} />
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      order: { xs: 1, md: 0 },
                      position: "relative",
                      aspectRatio: "4 / 3",
                      borderRadius: "10px",
                      overflow: "hidden",
                      background: cutout
                        ? "linear-gradient(160deg, #EAF3FB 0%, #DCEAF7 100%)"
                        : "#E3EFFA",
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
                        p: cutout ? 3 : 0,
                        mixBlendMode: cutout ? "multiply" : "normal",
                        transition: "transform 0.5s ease",
                      }}
                    />
                  </Box>
                </Box>
              );
            })}
          </Box>
        ))}
      </Container>
    </Box>
  );
}
