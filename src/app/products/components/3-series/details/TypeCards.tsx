"use client";

import { Box, Typography } from "@mui/material";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import type { TypeCards as Cards } from "@/app/products/data/seriesDetails";
import DetailSection from "./DetailSection";
import { BRAND, CARD_RADIUS, LINE, MONO, TINT } from "../configurator/styles";

/**
 * A photo card per body type (or other variant). "Configure" picks that value
 * in the configurator above, so the visitor goes straight to its models.
 */
export default function TypeCards({ cards, bg, onPick }: { cards: Cards; bg: string; onPick?: (option: string, value: string) => void }) {
  return (
    <DetailSection bg={bg} eyebrow="Shop By Type" title={cards.title} sub={cards.sub}>
      <Box
        sx={{
          display: "grid",
          gap: { xs: 1.5, md: 2.5 },
          // Phones: a sideways-swiping row; larger screens: a grid.
          gridAutoFlow: { xs: "column", sm: "row" },
          gridAutoColumns: { xs: "78%", sm: "auto" },
          gridTemplateColumns: { sm: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))", lg: "repeat(5, minmax(0, 1fr))" },
          overflowX: { xs: "auto", sm: "visible" },
          scrollSnapType: { xs: "x mandatory", sm: "none" },
          // Bleed to the screen edge on phones (Wide's 16px gutter).
          mx: { xs: -2, sm: 0 },
          px: { xs: 2, sm: 0 },
          pb: { xs: 2, sm: 0 },
          scrollPaddingLeft: { xs: 16 },
        }}
      >
        {cards.items.map((t) => (
          <Box
            key={t.value}
            component="article"
            sx={{
              scrollSnapAlign: "start",
              display: "flex",
              flexDirection: "column",
              borderRadius: CARD_RADIUS,
              overflow: "hidden",
              bgcolor: "#fff",
              border: `1px solid ${LINE}`,
              boxShadow: "0 1px 2px rgba(15,40,70,0.04)",
              transition: "box-shadow 0.2s ease, transform 0.2s ease",
              "&:hover": { borderColor: "rgba(0,114,188,0.35)", boxShadow: "0 18px 40px rgba(0,83,155,0.12)", transform: "translateY(-4px)" },
            }}
          >
            <Box sx={{ position: "relative", aspectRatio: "1 / 1", bgcolor: "#fff", borderBottom: `1px solid ${LINE}` }}>
              <Box component="img" src={t.image} alt={`${t.name} ${cards.noun}`} loading="lazy" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", p: 2 }} />
              {t.flowImage && (
                <Box
                  component="img"
                  src={t.flowImage}
                  alt={`${t.name} flow pattern`}
                  loading="lazy"
                  sx={{ position: "absolute", right: 10, bottom: 10, width: 64, height: 64, objectFit: "contain", bgcolor: TINT, borderRadius: "6px", border: `1px solid ${LINE}`, p: 0.5 }}
                />
              )}
            </Box>
            <Box sx={{ p: 2.25, display: "flex", flexDirection: "column", gap: 1, flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                <Typography component="h3" sx={{ fontWeight: 800, fontSize: "1rem", lineHeight: 1.3 }}>
                  {t.name}
                </Typography>
                <Box className="no-caps" sx={{ flexShrink: 0, fontFamily: MONO, fontWeight: 700, fontSize: "0.82rem", color: "#fff", bgcolor: BRAND, px: 1, py: 0.25, borderRadius: "4px" }}>
                  {t.code}
                </Box>
              </Box>
              <Typography sx={{ color: "text.secondary", fontSize: "0.88rem", lineHeight: 1.55, flex: 1 }}>{t.description}</Typography>
              {onPick && (
                <Box
                  component="button"
                  type="button"
                  onClick={() => onPick(cards.option, t.value)}
                  sx={{ mt: 0.5, alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 0.5, border: 0, bgcolor: "transparent", p: 0, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: "0.86rem", color: BRAND, "&:hover": { textDecoration: "underline" } }}
                >
                  Configure This Type
                  <ArrowUpwardRoundedIcon sx={{ fontSize: 16 }} />
                </Box>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </DetailSection>
  );
}
