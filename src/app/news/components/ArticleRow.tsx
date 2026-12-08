/** One post in a section list: image left; title, date, excerpt and "Read more" right. */
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, outlineButtonSx } from "@/app/Common/ui";
import { isCutout, type Blog } from "../listing";
import PostMeta from "./PostMeta";

export default function ArticleRow({ blog }: { blog: Blog }) {
  // Covers and application photos fill the box; product cut-outs show whole.
  const cutout = isCutout(blog);
  const href = `/news/${blog.slug}`;
  return (
    <Box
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
        <PostMeta blog={blog} />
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
}
