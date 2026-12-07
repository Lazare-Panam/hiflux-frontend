import { Box, Typography } from "@mui/material";
import { BLUE } from "@/app/Landing/ui";
import { EYEBROW } from "./PageHero";

/**
 * Left-aligned section heading: eyebrow, h2 and a short line, with an optional
 * slot on the right (a count, a link). The category pages use it instead of the
 * centred SectionTitle of /products.
 */
export default function SectionHeader({
  eyebrow,
  title,
  sub,
  aside,
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  aside?: React.ReactNode;
  id?: string;
}) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 2, mb: { xs: 3, md: 4 } }}>
      <Box sx={{ maxWidth: 760 }}>
        {eyebrow && <Typography sx={{ ...EYEBROW, color: BLUE, mb: 1 }}>{eyebrow}</Typography>}
        <Typography id={id} component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.15 }}>
          {title}
        </Typography>
        {sub && <Typography sx={{ mt: 1, color: "text.secondary", fontSize: { xs: "0.98rem", md: "1.05rem" }, lineHeight: 1.65 }}>{sub}</Typography>}
      </Box>
      {aside}
    </Box>
  );
}
