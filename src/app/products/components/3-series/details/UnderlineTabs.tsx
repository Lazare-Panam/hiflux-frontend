import { useRef } from "react";
import { Box } from "@mui/material";
import { useMoreBelow } from "./useMoreBelow";
import { BRAND, LINE } from "../configurator/styles";

type Props = {
  /** Read out by screen readers, e.g. "Body Type". */
  label: string;
  items: { value: string; label: string }[];
  value: string | undefined;
  onChange: (value: string) => void;
};

/** A row of tabs with a blue underline on the picked one; scrolls sideways when it doesn't fit, fading at the right edge while there are more tabs. */
export default function UnderlineTabs({ label, items, value, onChange }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);
  const more = useMoreBelow(rowRef, undefined, "x");
  const fade = more ? "linear-gradient(90deg, #000 80%, transparent)" : "none";
  return (
    <Box ref={rowRef} role="tablist" aria-label={label} sx={{ display: "flex", overflowX: "auto", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, borderBottom: `1px solid ${LINE}`, px: { xs: 1, md: 2 }, maskImage: fade, WebkitMaskImage: fade }}>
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
            sx={{ flexShrink: 0, border: 0, bgcolor: "transparent", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: "0.9rem", px: { xs: 1.5, md: 2.25 }, py: 2, color: on ? BRAND : "text.secondary", boxShadow: on ? `inset 0 -3px 0 ${BRAND}` : "none", "&:hover": { color: BRAND }, "&:focus": { outline: "none" }, "&:focus-visible": { outline: `2px solid ${BRAND}`, outlineOffset: -2 } }}
          >
            {item.label}
          </Box>
        );
      })}
    </Box>
  );
}
