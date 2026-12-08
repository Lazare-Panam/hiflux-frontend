/**
 * The section lists on /news (Schwer news style): a centred title, then a
 * wide framed panel with a small header and one ArticleRow per post.
 */
import { Box, Typography } from "@mui/material";
import { CONTENT_MAX, LINE } from "@/app/Common/ui";
import type { NewsSection } from "../listing";
import ArticleRow from "./ArticleRow";

export default function NewsSections({ sections }: { sections: NewsSection[] }) {
  return (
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
              {sec.posts.map((blog) => (
                <ArticleRow key={blog.slug} blog={blog} />
              ))}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
