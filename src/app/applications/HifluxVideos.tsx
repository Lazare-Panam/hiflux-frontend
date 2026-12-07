"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { BLUE, CONTENT_MAX, LINE, RADIUS } from "@/app/Landing/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";

// "See HIFLUX at work": HIFLUX's own English introduction video (from the
// Video page on hiflux.net, hosted on HIFLUX's YouTube channel) beside two
// short HIFLUX factory clips from our blob. The YouTube player only loads
// when the visitor presses play (privacy-enhanced youtube-nocookie domain).
const INTRO_ID = "hbpx0AeynZ4";
const B = "https://pblol2.blob.core.windows.net/hiflux/Homepage";
// The film's YouTube thumbnail behind the play button.
const POSTER = `https://i.ytimg.com/vi/${INTRO_ID}/sddefault.jpg`;
const CLIPS = [
  { src: `${B}/video-hiflux-cnc-milling.mp4`, label: "CNC Machining In Daejeon" },
  { src: `${B}/video-hiflux-inspection.mp4`, label: "Inspection Before Dispatch" },
];

export default function HifluxVideos({ bg = "#fff" }: { bg?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <Box component="section" id="hiflux-film" sx={{ py: { xs: 6, md: 10 }, bgcolor: bg, scrollMarginTop: 120 }}>
      <Wide>
        <SectionHeader eyebrow="Video" title="See HIFLUX At Work" sub="Watch HIFLUX's full introduction film, with sound, plus clips from the factory floor in Daejeon where every valve, fitting and tube we supply is made." />
      </Wide>
      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gap: { xs: 1.5, md: 2.5 },
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gridTemplateRows: { md: "1fr 1fr" },
        }}
      >
        {/* HIFLUX introduction video: poster first, YouTube player on play */}
        <Box sx={{ gridRow: { md: "span 2" }, position: "relative", aspectRatio: "16 / 9", borderRadius: RADIUS, overflow: "hidden", bgcolor: "#dfe6ee", boxShadow: "0 18px 44px rgba(15,40,70,0.14)" }}>
          {playing ? (
            <Box
              component="iframe"
              src={`https://www.youtube-nocookie.com/embed/${INTRO_ID}?autoplay=1&rel=0&modestbranding=1`}
              title="HIFLUX introduction video"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            />
          ) : (
            <Box
              component="button"
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play the HIFLUX introduction video"
              sx={{ position: "absolute", inset: 0, p: 0, border: 0, cursor: "pointer", bgcolor: "transparent", "&:hover .play": { transform: "translate(-50%, -50%) scale(1.08)" } }}
            >
              {/* The film's own thumbnail from YouTube */}
              <Box component="img" src={POSTER} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <Box aria-hidden sx={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,30,60,0) 55%, rgba(0,30,60,0.35) 100%)" }} />
              <Box
                className="play"
                sx={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: { xs: 64, md: 84 }, height: { xs: 64, md: 84 }, borderRadius: "50%", bgcolor: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(0,83,155,0.4)", transition: "transform 0.2s ease" }}
              >
                <PlayArrowRoundedIcon sx={{ fontSize: { xs: 40, md: 52 } }} />
              </Box>
              <Box sx={{ position: "absolute", left: 0, bottom: 0, bgcolor: "#fff", color: BLUE, fontWeight: 700, fontSize: "0.95rem", px: 2, py: 1, borderTopRightRadius: RADIUS }}>
                HIFLUX Introduction Film · Full Video
              </Box>
            </Box>
          )}
        </Box>

        {/* Two short HIFLUX factory clips */}
        {CLIPS.map((c) => (
          <Box key={c.src} component="figure" sx={{ m: 0, position: "relative", minHeight: { xs: 200, md: 0 }, borderRadius: RADIUS, overflow: "hidden", border: `1px solid ${LINE}`, bgcolor: "#dfe6ee" }}>
            <Box component="video" autoPlay muted loop playsInline aria-hidden src={c.src} sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <Typography component="figcaption" sx={{ position: "absolute", left: 0, bottom: 0, bgcolor: "#fff", color: BLUE, fontWeight: 700, fontSize: "0.92rem", px: 1.75, py: 0.9, borderTopRightRadius: RADIUS }}>
              {c.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
