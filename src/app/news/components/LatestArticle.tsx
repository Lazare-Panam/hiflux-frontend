/** The newest post, featured large at the top of /news. */
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, CONTENT_MAX, PANEL_BLUE, solidButtonSx } from "@/app/Common/ui";
import { isCutout, type Blog } from "../listing";
import PostMeta from "./PostMeta";

export default function LatestArticle({ latest }: { latest: Blog }) {
  return (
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
          <PostMeta blog={latest} />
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
  );
}
