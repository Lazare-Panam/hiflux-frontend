import { Table, TableBody, TableCell, TableRow, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { BRAND } from "./styles";
import { unitCaps } from "@/app/products/components/shared/unitCaps";

/** "Specifications" heading and a striped two-column table. */
export default function SpecTable({ specs }: { specs: [string, string][] }) {
  return (
    <>
      <Typography
        sx={{
          fontSize: "0.72rem",
          fontWeight: 900,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "text.secondary",
          mb: 1.5,
        }}
      >
        Specifications
      </Typography>

      <Table
        size="small"
        sx={{
          border: `1px solid ${alpha(BRAND, 0.12)}`,
          borderRadius: "8px",
          overflow: "hidden",
          "& td, & th": { borderBottom: `1px solid ${alpha(BRAND, 0.08)}` },
          "& tr:last-of-type td, & tr:last-of-type th": { borderBottom: "none" },
        }}
      >
        <TableBody>
          {specs.map(([label, value], i) => (
            <TableRow key={label} sx={{ bgcolor: i % 2 === 0 ? "#fff" : alpha(BRAND, 0.02) }}>
              <TableCell
                component="th"
                sx={{
                  width: "40%",
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  color: "text.secondary",
                  textTransform: "uppercase",
                  letterSpacing: "0.03em",
                }}
              >
                {label}
              </TableCell>
              <TableCell className={unitCaps(value)} sx={{ fontSize: "0.9rem", fontWeight: 600 }}>{value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
