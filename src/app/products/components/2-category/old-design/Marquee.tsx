import { Box, Typography } from "@mui/material";

/** A line of short facts that scrolls sideways forever (pauses on hover). */
export default function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Box
      sx={{
        borderBottom: "1px solid #eee",
        py: 1.5,
        bgcolor: "background.paper",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <style>{`@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
      <Box
        sx={{
          display: "flex",
          width: "max-content",
          animation: "marquee 28s linear infinite",
          "&:hover": { animationPlayState: "paused" },
        }}
      >
        {/* The list twice in a row, so the loop has no gap. */}
        {[1, 2].map((i) => (
          <Box key={i} sx={{ display: "flex", gap: 6, pr: 6 }}>
            {items.map((item) => (
              <Typography
                key={item}
                sx={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: "text.secondary",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    flexShrink: 0,
                  }}
                />
                {item}
              </Typography>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
