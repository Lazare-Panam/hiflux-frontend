"use client";

import Link from "next/link";
import { Chip, TableCell } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { BRAND, MONO, cellSx } from "./tableStyles";
import { unitCaps } from "@/app/products/components/shared/unitCaps";

/**
 * One spec value in a row. "End Connection" shows as a small chip; an empty
 * value as a dash. The first column is the part number and carries a real
 * <a href> to the model page so search engines can discover each SKU (the
 * row's own click still handles click-anywhere for people).
 */
export default function SpecCell({
  specKey,
  value,
  first,
  href,
  label,
}: {
  specKey: string;
  value: string | undefined;
  first: boolean;
  href: string;
  label: string;
}) {
  const content = !value ? (
    "—"
  ) : specKey === "End Connection" ? (
    <Chip
      label={value}
      size="small"
      sx={{ fontSize: "0.72rem", fontWeight: 700, bgcolor: alpha(BRAND, 0.08), color: BRAND, borderRadius: "3px" }}
    />
  ) : (
    <span className={unitCaps(value)}>{value}</span>
  );

  return (
    <TableCell
      sx={{
        ...cellSx,
        ...(first && {
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: "0.98rem",
          letterSpacing: "0.02em",
          "& .sku-link": {
            color: "inherit",
            textDecoration: "none",
            textUnderlineOffset: "3px",
            transition: "color 0.15s ease",
          },
        }),
      }}
    >
      {first ? (
        // stopPropagation: the link navigates, so the row's click must not navigate a second time.
        <Link href={href} aria-label={label} onClick={(e) => e.stopPropagation()} className="sku-link">
          {content}
        </Link>
      ) : (
        content
      )}
    </TableCell>
  );
}
