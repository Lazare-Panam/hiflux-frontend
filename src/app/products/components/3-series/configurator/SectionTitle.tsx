import { Typography } from "@mui/material";
import { BRAND } from "./styles";

/** Small blue capitals heading ("Overview", "Key features"...). */
export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      component="h2"
      sx={{
        fontSize: "0.8rem",
        fontWeight: 800,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: BRAND,
        mb: 1.5,
      }}
    >
      {children}
    </Typography>
  );
}
