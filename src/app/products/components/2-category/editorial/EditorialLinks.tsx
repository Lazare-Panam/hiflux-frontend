import { Box, Button } from "@mui/material";
import type { CTA } from "../../../data/editorial";

// Server components (no click handlers). Links use MUI Button/anchor `href`,
// not `component={Link}`, which would break prerender in a Server Component.

/** Opens outside links in a new tab. */
const externalProps = (cta: CTA) => (cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** A row of buttons: the first is filled, the rest outlined. */
export function ButtonRow({
  ctas,
  align = "flex-start",
}: {
  ctas: CTA[];
  align?: "flex-start" | "center";
}) {
  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: align }}>
      {ctas.map((cta, i) => (
        <Button
          key={cta.label}
          href={cta.href}
          {...externalProps(cta)}
          variant={i === 0 ? "contained" : "outlined"}
          size="large"
          sx={{
            borderRadius: "8px",
            px: 4,
            py: 1.5,
            fontWeight: 700,
            textTransform: "none",
            ...(i !== 0 && {
              borderColor: "#ddd",
              color: "text.primary",
            }),
          }}
        >
          {cta.label}
        </Button>
      ))}
    </Box>
  );
}

/** A blue text link with an arrow: "Read the guide →". */
export function InlineLink({ cta }: { cta: CTA }) {
  return (
    <Box
      component="a"
      href={cta.href}
      {...externalProps(cta)}
      sx={{
        color: "primary.main",
        fontWeight: 700,
        fontSize: "0.95rem",
        textDecoration: "none",
        "&:hover": { textDecoration: "underline" },
      }}
    >
      {cta.label} →
    </Box>
  );
}
