/**
 * Under each application: "Recommended HIFLUX components" with the guide
 * and contact buttons, then up to six ComponentCards.
 */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { outlineButtonSx, solidButtonSx } from "@/app/Common/ui";
import { guideSlug } from "@/app/news/data/posts/applications";
import type { Application } from "../data";
import { EYEBROW } from "./styles";
import ComponentCard from "./ComponentCard";

type Props = {
  app: Application;
  /** [component name, what it is used for] pairs. */
  parts: [string, string][];
  flip: boolean;
};

export default function RecommendedComponents({ app, parts, flip }: Props) {
  if (parts.length === 0) return null;
  return (
    <Box sx={{ mt: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 2,
          mb: 2.5,
        }}
      >
        <Typography
          component="h3"
          sx={{
            ...EYEBROW,
            fontSize: "0.8rem",
            color: "text.primary",
          }}
        >
          Recommended HIFLUX components
        </Typography>
        <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
          <Link
            href={`/news/${guideSlug(app.slug)}`}
            style={{ textDecoration: "none" }}
          >
            <Box component="span" sx={solidButtonSx}>
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
              Read the full guide
            </Box>
          </Link>
          <Link href="/contact" style={{ textDecoration: "none" }}>
            <Box
              component="span"
              sx={{ ...outlineButtonSx, bgcolor: "#fff" }}
            >
              {app.closing.heading}
            </Box>
          </Link>
        </Box>
      </Box>
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gap: { xs: 1.25, md: 2 },
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            lg: "repeat(3, 1fr)",
          },
        }}
      >
        {parts.map(([name, use], n) => (
          <ComponentCard key={name} name={name} use={use} n={n} flip={flip} />
        ))}
      </Box>
    </Box>
  );
}
