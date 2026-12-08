"use client";

import { Button } from "@mui/material";
import { alpha } from "@mui/material/styles";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import CheckIcon from "@mui/icons-material/Check";
import { BRAND } from "./tableStyles";

/**
 * "Add to Cart" (turns green, "Added", for a moment after a click).
 * "row" = small outlined button in the row; "panel" = filled one in the open details.
 */
export default function AddButton({
  justAdded,
  onClick,
  size = "row",
}: {
  justAdded: boolean;
  onClick: (e: React.MouseEvent) => void;
  size?: "row" | "panel";
}) {
  return (
    <Button
      variant={justAdded || size === "panel" ? "contained" : "outlined"}
      size="small"
      disableElevation
      onClick={onClick}
      startIcon={justAdded ? <CheckIcon /> : <AddShoppingCartIcon />}
      sx={{
        textTransform: "none",
        fontWeight: 700,
        fontSize: size === "panel" ? "0.95rem" : "0.86rem",
        borderRadius: "8px",
        whiteSpace: "nowrap",
        px: size === "panel" ? 2.5 : 1.5,
        transition: "background-color 0.2s, color 0.2s, border-color 0.2s",
        ...(justAdded
          ? { bgcolor: "#2e7d32", "&:hover": { bgcolor: "#2e7d32" } }
          : size === "panel"
            ? { bgcolor: BRAND, "&:hover": { bgcolor: "#005a94" } }
            : {
                borderColor: alpha(BRAND, 0.5),
                color: BRAND,
                bgcolor: "#fff",
                "&:hover": { borderColor: BRAND, bgcolor: alpha(BRAND, 0.06) },
              }),
      }}
    >
      {justAdded ? "Added" : "Add to Cart"}
    </Button>
  );
}
