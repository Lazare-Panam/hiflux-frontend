"use client";

import { Button } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { BRAND } from "./tableStyles";

/** "Request Quote" for models without an online price; opens the model's page. */
export default function QuoteButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="outlined"
      size="small"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      sx={{
        textTransform: "none",
        fontWeight: 700,
        fontSize: "0.86rem",
        borderRadius: "8px",
        whiteSpace: "nowrap",
        borderColor: alpha(BRAND, 0.5),
        color: BRAND,
        "&:hover": { borderColor: BRAND, bgcolor: alpha(BRAND, 0.06) },
      }}
    >
      Request Quote
    </Button>
  );
}
