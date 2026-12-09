import { Box } from "@mui/material";
import { BRAND, LINE } from "../configurator/styles";

type Props = {
  /** Read out by screen readers, e.g. "Body Type". */
  label: string;
  items: { value: string; label: string }[];
  value: string | undefined;
  onChange: (value: string) => void;
};

/** A row of tabs with a blue underline on the picked one; scrolls sideways on phones. */
export default function UnderlineTabs({ label, items, value, onChange }: Props) {
  return (
    <Box role="tablist" aria-label={label} sx={{ display: "flex", overflowX: "auto", borderBottom: `1px solid ${LINE}`, px: { xs: 1, md: 2 } }}>
      {items.map((item) => {
        const on = item.value === value;
        return (
          <Box
            key={item.value}
            component="button"
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(item.value)}
            sx={{ flexShrink: 0, border: 0, bgcolor: "transparent", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: "0.9rem", px: { xs: 1.5, md: 2.25 }, py: 2, color: on ? BRAND : "text.secondary", boxShadow: on ? `inset 0 -3px 0 ${BRAND}` : "none", "&:hover": { color: BRAND } }}
          >
            {item.label}
          </Box>
        );
      })}
    </Box>
  );
}
