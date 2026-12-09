import { Box } from "@mui/material";
import { BRAND } from "../configurator/styles";

/** Phones only: one dot per card under a card slider; the current one is a longer bar. Tapping a dot jumps there. */
export default function SliderDots({ labels, shown, onPick }: { labels: string[]; shown: number; onPick: (i: number) => void }) {
  return (
    <Box sx={{ display: { xs: "flex", sm: "none" }, justifyContent: "center", gap: 1, mt: 2 }}>
      {labels.map((label, i) => {
        const on = i === shown;
        return (
          <Box
            key={label}
            component="button"
            type="button"
            aria-label={`Show ${label}`}
            aria-current={on || undefined}
            onClick={() => onPick(i)}
            sx={{ p: 0, border: 0, cursor: "pointer", height: 8, width: on ? 24 : 8, borderRadius: 4, bgcolor: on ? BRAND : "rgba(0,114,188,0.25)", transition: "width 0.2s ease, background-color 0.2s ease" }}
          />
        );
      })}
    </Box>
  );
}
