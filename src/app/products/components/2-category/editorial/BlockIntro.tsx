import { Typography } from "@mui/material";

/** The heading and paragraphs every editorial block starts with (both optional). */
export default function BlockIntro({ heading, paragraphs }: { heading?: string; paragraphs?: string[] }) {
  return (
    <>
      {heading && (
        <Typography
          variant="h3"
          sx={{ fontSize: { xs: 22, md: 28 }, fontWeight: 800, mb: 2.5 }}
        >
          {heading}
        </Typography>
      )}
      {paragraphs?.map((p, i) => (
        <Typography
          key={i}
          sx={{ color: "text.secondary", lineHeight: 1.85, mb: 2 }}
        >
          {p}
        </Typography>
      ))}
    </>
  );
}
