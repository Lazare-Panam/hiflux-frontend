import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { CONTENT_MAX, LINE, PANEL_BLUE, RADIUS, SectionTitle, sectionFont } from "../Common/ui";

// Homepage "Inside HIFLUX" section: a photo mosaic of the manufacturer's own factory, test
// equipment and exhibitions (HIFLUX Co., Ltd photos from hiflux.net, hosted in
// our blob under hiflux/hiflux-net/). None of these photos appear in any
// other homepage section.

const B = "https://pblol2.blob.core.windows.net/hiflux/hiflux-net";

const TILES = [
  {
    src: `${B}/feature/world-hydrogen-expo-booth-wide.jpg`,
    alt: "Visitors at the HIFLUX stand at a hydrogen exhibition in Korea",
    title: "Hydrogen Exhibitions",
    text: "HIFLUX At H2 MEET, Asia's Largest Hydrogen Exhibition.",
    big: true,
  },
  {
    src: `${B}/factory/factory-11.jpg`,
    alt: "CNC machining floor at the HIFLUX factory",
    title: "CNC Machining",
    text: "Bodies And Fittings Made In-House.",
  },
  {
    src: `${B}/factory/factory-10.jpg`,
    alt: "Laser marking system at the HIFLUX factory",
    title: "Laser Marking",
    text: "Serial Numbers Marked On The Body.",
  },
  {
    src: `${B}/feature/test-rig-manifold.jpg`,
    alt: "HIFLUX manifold blocks and tubing on a high-pressure rig",
    title: "In Service",
    text: "Manifold Blocks And Tubing In Use.",
  },
  {
    src: `${B}/lab/lab-test-03.jpg`,
    alt: "Test equipment in the HIFLUX research lab",
    title: "Research And Testing",
    text: "HIFLUX's Own Test Lab In Korea.",
  },
];

export default function FactoryMosaic() {
  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: "#fff", pt: { xs: 6, md: 8 }, pb: { xs: 7, md: 10 } }}>
      <SectionTitle sub="Every Part Is Made By HIFLUX Co., Ltd In Daejeon, South Korea.">Inside HIFLUX</SectionTitle>

      <Box
        sx={{
          maxWidth: CONTENT_MAX,
          mx: "auto",
          px: { xs: 2, md: 4 },
          display: "grid",
          gap: { xs: 1.5, md: 2.5 },
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          gridAutoRows: { xs: 220, md: 270 },
        }}
      >
        {TILES.map((t) => (
          <Box
            key={t.title}
            component="figure"
            sx={{
              m: 0,
              gridColumn: t.big ? "span 2" : "span 1",
              gridRow: t.big ? { xs: "span 1", md: "span 2" } : "span 1",
              display: "flex",
              flexDirection: "column",
              borderRadius: RADIUS,
              overflow: "hidden",
              border: `1px solid ${LINE}`,
              bgcolor: "#fff",
              "& img": { transition: "transform 0.5s ease" },
              "&:hover img": { transform: "scale(1.04)" },
            }}
          >
            <Box sx={{ position: "relative", flex: 1, overflow: "hidden" }}>
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes={t.big ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"}
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Box component="figcaption" sx={{ height: t.big ? undefined : { xs: 92, md: 86 }, overflow: "hidden", bgcolor: PANEL_BLUE, px: { xs: 1.5, md: 2.25 }, py: { xs: 1.25, md: 1.5 } }}>
              <Typography component="h3" sx={{ fontWeight: 700, fontSize: t.big ? { xs: "1rem", md: "1.3rem" } : { xs: "0.95rem", md: "1.05rem" }, lineHeight: 1.25 }}>
                {t.title}
              </Typography>
              <Typography sx={{ fontSize: { xs: "0.82rem", md: "0.92rem" }, color: "text.secondary", lineHeight: 1.45, mt: 0.25 }}>{t.text}</Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
