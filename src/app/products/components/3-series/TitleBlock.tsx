import { Box, Typography } from "@mui/material";
import { eyebrow } from "./pageStyles";

/** "HIFLUX <category>", the H1, a one-line feature, and the key-spec strip. */
export default function TitleBlock({
  category,
  name,
  tagline,
  keySpecs,
}: {
  category: string;
  name: string;
  tagline?: string;
  keySpecs: [string, string][];
}) {
  return (
    <Box sx={{ order: 1 }}>
      <Typography sx={eyebrow}>HIFLUX {category}</Typography>
      <Typography
        component="h1"
        sx={{ mt: 1, fontWeight: 800, fontSize: { xs: "1.9rem", md: "2.5rem" }, lineHeight: 1.12, letterSpacing: "-0.02em", color: "text.primary", textTransform: "none" }}
      >
        {name}
      </Typography>
      {tagline && (
        <Typography sx={{ mt: 1.25, color: "text.secondary", fontSize: "1.05rem", textTransform: "none" }}>{tagline}</Typography>
      )}

      {keySpecs.length > 0 && (
        <Box
          sx={{
            mt: 3,
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: `repeat(${keySpecs.length}, 1fr)` },
            border: "1px solid rgba(15,40,70,0.1)",
            borderRadius: "14px",
            overflow: "hidden",
            bgcolor: "#fff",
          }}
        >
          {keySpecs.map(([k, v], i) => (
            <Box
              key={k}
              sx={{
                p: 2,
                borderLeft: { sm: i === 0 ? 0 : "1px solid rgba(15,40,70,0.1)" },
                borderTop: { xs: i >= 2 ? "1px solid rgba(15,40,70,0.1)" : 0, sm: 0 },
                borderRight: { xs: i % 2 === 0 ? "1px solid rgba(15,40,70,0.1)" : 0, sm: 0 },
              }}
            >
              <Typography sx={{ ...eyebrow, color: "text.secondary", fontSize: "0.68rem", letterSpacing: "0.12em" }}>{k}</Typography>
              <Typography sx={{ mt: 0.5, fontWeight: 800, fontSize: "0.98rem", lineHeight: 1.35, color: "text.primary", textTransform: "none" }}>{v}</Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
