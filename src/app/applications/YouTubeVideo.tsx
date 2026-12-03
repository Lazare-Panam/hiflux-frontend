"use client";

import { useState } from "react";
import { Box } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { BLUE, RADIUS } from "@/app/Landing/ui";

// A YouTube video that shows only its thumbnail and a play button until the
// visitor clicks; then the player loads from the privacy-enhanced
// youtube-nocookie domain and starts playing in place.
export default function YouTubeVideo({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <Box sx={{ position: "relative", aspectRatio: "16 / 9", bgcolor: "#dfe6ee", overflow: "hidden", borderRadius: RADIUS }}>
      {playing ? (
        <Box
          component="iframe"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        />
      ) : (
        <Box
          component="button"
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          sx={{
            position: "absolute",
            inset: 0,
            p: 0,
            border: 0,
            cursor: "pointer",
            bgcolor: "transparent",
            "& img": { transition: "transform 0.5s ease" },
            "&:hover img": { transform: "scale(1.04)" },
            "&:hover .play": { transform: "translate(-50%, -50%) scale(1.08)" },
          }}
        >
          <Box
            component="img"
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            srcSet={`https://i.ytimg.com/vi/${id}/hqdefault.jpg 480w, https://i.ytimg.com/vi/${id}/maxresdefault.jpg 1280w`}
            sizes="(max-width: 900px) 100vw, 50vw"
            alt=""
            loading="lazy"
            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <Box
            className="play"
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: 58, md: 72 },
              height: { xs: 58, md: 72 },
              borderRadius: "50%",
              bgcolor: BLUE,
              color: "#fff",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 8px 24px rgba(0,40,80,0.35)",
              transition: "transform 0.2s ease",
            }}
          >
            <PlayArrowRoundedIcon sx={{ fontSize: { xs: 36, md: 44 } }} />
          </Box>
        </Box>
      )}
    </Box>
  );
}
