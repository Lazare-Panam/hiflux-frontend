/**
 * One "Recommended HIFLUX components" card: number, name, what it is used
 * for, and "View range" when we have a product page for it (then the whole
 * card is a link).
 */
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { BLUE, GREY_BG, LINE, PANEL_BLUE, RADIUS } from "@/app/Common/ui";
import { linkFor } from "../content";

type Props = {
  name: string;
  use: string;
  /** Position in the list (0 = "01"). */
  n: number;
  /** On a grey section the cards are white, and the other way round. */
  flip: boolean;
};

export default function ComponentCard({ name, use, n, flip }: Props) {
  const href = linkFor(name);
  const card = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        gap: 2,
        p: { xs: 2, md: 2.5 },
        bgcolor: flip ? "#fff" : GREY_BG,
        border: `1px solid ${LINE}`,
        borderLeft: `3px solid ${href ? BLUE : "#9CC9EA"}`,
        borderRadius: RADIUS,
        transition:
          "background-color 0.2s ease, box-shadow 0.2s ease",
        ...(href && {
          "&:hover": {
            bgcolor: PANEL_BLUE,
            boxShadow: "0 10px 24px rgba(0,83,155,0.1)",
          },
          "&:hover .go": { transform: "translateX(4px)" },
        }),
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: "1.3rem",
          lineHeight: 1,
          color: "#9CC9EA",
          minWidth: 28,
        }}
      >
        {String(n + 1).padStart(2, "0")}
      </Typography>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.02rem",
            lineHeight: 1.3,
            color: "text.primary",
          }}
        >
          {name}
        </Typography>
        <Typography
          sx={{
            mt: 0.5,
            fontSize: "0.9rem",
            lineHeight: 1.5,
            color: "text.secondary",
          }}
        >
          {use}
        </Typography>
        {href && (
          <Box
            sx={{
              mt: 1.25,
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: BLUE,
              fontWeight: 600,
              fontSize: "0.88rem",
            }}
          >
            View range
            <ArrowForwardIcon
              className="go"
              sx={{
                fontSize: 16,
                transition: "transform 0.2s ease",
              }}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
  return (
    <Box component="li">
      {href ? (
        <Link
          href={href}
          style={{
            textDecoration: "none",
            display: "block",
            height: "100%",
          }}
        >
          {card}
        </Link>
      ) : (
        card
      )}
    </Box>
  );
}
