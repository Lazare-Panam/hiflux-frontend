/** "Browse by topic": one card per section that jumps down to it. */
import { Box, Typography } from "@mui/material";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import { BLUE, CONTENT_MAX, LINE, PANEL_BLUE } from "@/app/Common/ui";
import type { NewsSection } from "../listing";

export default function TopicCards({ sections }: { sections: NewsSection[] }) {
  return (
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
  );
}
