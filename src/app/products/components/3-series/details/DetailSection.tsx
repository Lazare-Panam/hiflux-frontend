import { Box, Typography } from "@mui/material";
import { EYEBROW } from "@/app/products/components/shared/PageHero";
import { BRAND } from "../configurator/styles";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  children: React.ReactNode;
};

/** One tab of the series page's detail panel: eyebrow, heading, intro line, then the content. */
export default function DetailSection({ eyebrow, title, sub, children }: Props) {
  return (
    <Box component="section">
      <Typography sx={{ ...EYEBROW, color: BRAND }}>{eyebrow}</Typography>
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.3rem", md: "1.45rem" }, lineHeight: 1.2, mt: 0.5 }}>{title}</Typography>
      {sub && <Typography sx={{ color: "text.secondary", fontSize: "0.92rem", lineHeight: 1.6, mt: 0.75, maxWidth: 720 }}>{sub}</Typography>}
      <Box sx={{ mt: { xs: 2.25, md: 2.5 } }}>{children}</Box>
    </Box>
  );
}
