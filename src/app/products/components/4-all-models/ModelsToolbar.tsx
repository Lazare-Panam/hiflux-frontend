"use client";

import { Box, Chip, InputBase, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

/** Above the table: "All Models", "12 of 40", and the SKU search box. With a single model just "1 Model". */
export default function ModelsToolbar({ shown, total, query, onQuery, single = false }: { shown: number; total: number; query: string; onQuery: (q: string) => void; single?: boolean }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2,
        px: 3,
        py: 2,
        borderBottom: "1px solid rgba(15,40,70,0.08)",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
        <Typography component="h2" sx={{ fontSize: "1.2rem", fontWeight: 800, color: "text.primary" }}>
          {single ? "1 Model" : "All Models"}
        </Typography>
        {!single && (
          <Chip
            label={`${shown} of ${total}`}
            size="small"
            sx={{
              height: 24,
              fontSize: "0.8rem",
              fontWeight: 700,
              bgcolor: "rgba(0,114,188,0.1)",
              color: "#0072BC",
              "& .MuiChip-label": { textTransform: "none" },
            }}
          />
        )}
      </Box>
      {!single && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1.5,
            height: 42,
            width: { xs: "100%", sm: 300 },
            bgcolor: "#f5f8fb",
            border: "1px solid rgba(15,40,70,0.08)",
            borderRadius: "8px",
            transition: "border-color 0.15s ease, background-color 0.15s ease",
            "&:focus-within": { borderColor: "#0072BC", bgcolor: "#fff" },
          }}
        >
          <SearchIcon sx={{ fontSize: 20, color: "text.secondary" }} />
          <InputBase value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search SKU…" inputProps={{ "aria-label": "Search models by SKU" }} sx={{ flex: 1, fontSize: "0.98rem" }} />
        </Box>
      )}
    </Box>
  );
}
