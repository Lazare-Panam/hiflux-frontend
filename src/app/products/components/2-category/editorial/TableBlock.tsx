import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import type { EditorialBlock } from "../../../data/editorial";
import BlockIntro from "./BlockIntro";

type TableData = Extract<EditorialBlock, { type: "table" }>;

/** A reference table (first column bold), with an optional footnote. */
export default function TableBlock({ block }: { block: TableData }) {
  return (
    <Box>
      <BlockIntro heading={block.heading} paragraphs={block.paragraphs} />
      <Box sx={{ overflowX: "auto" }}>
        <Table
          sx={{
            minWidth: 520,
            borderTop: "1px solid",
            borderColor: "divider",
            "& td, & th": { verticalAlign: "top" },
          }}
        >
          <TableHead>
            <TableRow sx={{ bgcolor: "action.hover" }}>
              {block.columns.map((col) => (
                <TableCell key={col} sx={{ fontWeight: 800 }}>
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {block.rows.map((row, i) => (
              <TableRow key={i}>
                {row.map((cell, j) => (
                  <TableCell
                    key={j}
                    sx={{
                      fontWeight: j === 0 ? 700 : 400,
                      color: j === 0 ? "text.primary" : "text.secondary",
                    }}
                  >
                    {cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
      {block.footnote && (
        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "0.95rem",
            lineHeight: 1.7,
            mt: 2.5,
            fontStyle: "italic",
          }}
        >
          {block.footnote}
        </Typography>
      )}
    </Box>
  );
}
