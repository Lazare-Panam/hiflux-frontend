import { Box } from "@mui/material";
import SectionHeader from "@/app/products/components/shared/SectionHeader";
import Wide from "@/app/products/components/shared/Wide";

type Props = {
  /** Band colour; SeriesDetails alternates white and grey. */
  bg: string;
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  children: React.ReactNode;
};

/**
 * One full-width band on the series page, laid out like the category pages:
 * shared site width, eyebrow + heading + intro line, then the content.
 */
export default function DetailSection({ bg, eyebrow, title, sub, children }: Props) {
  return (
    <Box component="section" sx={{ bgcolor: bg, py: { xs: 6, md: 8 } }}>
      <Wide>
        <SectionHeader eyebrow={eyebrow} title={title} sub={sub} />
        {children}
      </Wide>
    </Box>
  );
}
