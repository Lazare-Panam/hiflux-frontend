"use client";

/**
 * The table of every model in a series: sortable columns, priced models
 * first, pages of 10/25/50. Each row is in ./table/VariantRow.tsx and the
 * sorting/paging rules are in ./table/tableLogic.ts (tested).
 */
import { useState } from "react";
import { Box, Table, TableHead, TableRow, TableCell, TableBody, TableSortLabel, TablePagination, Typography } from "@mui/material";
import type { ProductVariant } from "@/api/useProductVariants";
import { BRAND, ROW_LINE, headerSx } from "./table/tableStyles";
import { pageWindow, sortVariants, variantPrice, type SortDir } from "./table/tableLogic";
import VariantRow from "./table/VariantRow";

interface Props {
  variants: ProductVariant[];
  specKeys: string[];
  thumbnailImage: string;
  productName?: string;
  /** A single model: plain headings (nothing to sort), details open, no page controls. */
  single?: boolean;
}

export default function VariantsTable({ variants, specKeys, thumbnailImage, productName = "", single = false }: Props) {
  // Price gets its own formatted column at the end rather than a generic one.
  const columns = specKeys.filter((k) => k !== "Price");
  const showPrice = variants.some((v) => variantPrice(v) !== null);

  const [sortKey, setSortKey] = useState<string>(columns[0] ?? "");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  // Clicking the sorted column flips the direction; another column sorts A–Z.
  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sorted = sortVariants(variants, sortKey, sortDir);

  // Every row is rendered into the DOM (so each variant's <a href> is present
  // in the HTML for search crawlers); pagination only controls which slice is visible.
  const { currentPage, start: pageStart, end: pageEnd } = pageWindow(sorted.length, page, rowsPerPage);
  const colCount = columns.length + (showPrice ? 1 : 0) + 3;

  const sortable = (key: string, label: string) =>
    single ? (
      label
    ) : (
      <TableSortLabel
        active={sortKey === key}
        direction={sortKey === key ? sortDir : "asc"}
        onClick={() => handleSort(key)}
        sx={{
          "&.Mui-active": { color: BRAND },
          "& .MuiTableSortLabel-icon": { fontSize: 18 },
        }}
      >
        {label}
      </TableSortLabel>
    );

  return (
    <Box sx={{ flex: 1, minWidth: 0, overflowX: "auto" }}>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell sx={{ ...headerSx, width: 48 }} />
            <TableCell sx={{ ...headerSx, width: 72 }} />
            {columns.map((key) => (
              <TableCell key={key} sx={headerSx}>
                {sortable(key, key)}
              </TableCell>
            ))}
            {showPrice && <TableCell sx={headerSx}>{sortable("Price", "Price")}</TableCell>}
            <TableCell sx={{ ...headerSx, width: 150 }} />
          </TableRow>
        </TableHead>
        <TableBody>
          {sorted.length === 0 ? (
            <TableRow>
              <TableCell colSpan={colCount} align="center" sx={{ py: 8 }}>
                <Typography sx={{ color: "text.secondary", fontSize: "1rem" }}>No models match these filters.</Typography>
              </TableCell>
            </TableRow>
          ) : (
            sorted.map((v, i) => (
              <VariantRow
                key={v.id}
                variant={v}
                specKeys={columns}
                showPrice={showPrice}
                thumbnailImage={thumbnailImage}
                productName={productName}
                striped={(i - pageStart) % 2 === 1}
                hidden={i < pageStart || i >= pageEnd}
                defaultOpen={single}
              />
            ))
          )}
        </TableBody>
      </Table>
      {!single && (
        <TablePagination
          component="div"
          count={sorted.length}
          page={currentPage}
          rowsPerPage={rowsPerPage}
          onPageChange={(_, p) => setPage(p)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value));
            setPage(0);
          }}
          rowsPerPageOptions={[10, 25, 50]}
          sx={{ borderTop: ROW_LINE }}
        />
      )}
    </Box>
  );
}
