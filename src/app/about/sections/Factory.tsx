"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import { BLUE, GREY_BG, LINE } from "@/app/Common/ui";
import SectionHeader from "@/app/products/components/sections/SectionHeader";
import Wide from "@/app/products/components/sections/Wide";
import { EQUIPMENT, FACTORY_PHOTOS, PROCESS } from "../data";
import { CARD } from "./styles";

/**
 * "Made In Daejeon": the HIFLUX factory, its production steps and machines.
 * Data: PROCESS, EQUIPMENT and FACTORY_PHOTOS in ../data.ts.
 */

const PROCESS_ICONS = {
  design: DesignServicesOutlinedIcon,
  material: Inventory2OutlinedIcon,
  machining: PrecisionManufacturingOutlinedIcon,
  assembly: FactCheckOutlinedIcon,
  sales: HandshakeOutlinedIcon,
} as const;

export function Factory() {
  return (
    <Box component="section" sx={{ bgcolor: GREY_BG, py: { xs: 6, md: 10 } }}>
      <Wide>
        <SectionHeader
          eyebrow="Made In Daejeon"
          title="From Design To Dispatch, Under One Roof"
          sub="HIFLUX designs, machines, assembles and inspects in its own factory in Daedeok Techno Valley. Five teams take every order from drawing to delivery."
        />

        {/* Process */}
        <Box
          component="ol"
          sx={{
            listStyle: "none",
            p: 0,
            m: 0,
            display: "grid",
            gap: { xs: 1.5, md: 0 },
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(5, 1fr)",
            },
            position: "relative",
          }}
        >
          <Box
            aria-hidden
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              top: 31,
              left: "10%",
              right: "10%",
              height: 2,
              background: `repeating-linear-gradient(90deg, ${BLUE} 0 8px, transparent 8px 14px)`,
              opacity: 0.35,
            }}
          />
          {PROCESS.map((p, i) => {
            const Icon = PROCESS_ICONS[p.key as keyof typeof PROCESS_ICONS];
            return (
              <Box
                component="li"
                key={p.key}
                sx={{
                  position: "relative",
                  textAlign: { md: "center" },
                  px: { md: 2 },
                  display: { xs: "flex", md: "block" },
                  gap: 2,
                  alignItems: "flex-start",
                }}
              >
                <Box
                  sx={{
                    mx: { md: "auto" },
                    width: 64,
                    height: 64,
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: "#fff",
                    border: `2px solid ${BLUE}`,
                    color: BLUE,
                    display: "grid",
                    placeItems: "center",
                    position: "relative",
                    boxShadow: "0 8px 20px rgba(0,40,90,0.10)",
                  }}
                >
                  <Icon sx={{ fontSize: 28 }} />
                  <Box
                    sx={{
                      position: "absolute",
                      top: -6,
                      right: -6,
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      bgcolor: BLUE,
                      color: "#fff",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {i + 1}
                  </Box>
                </Box>
                <Box>
                  <Typography sx={{ mt: { md: 2 }, fontWeight: 800, fontSize: "1.05rem" }}>{p.title}</Typography>
                  <Typography
                    sx={{
                      mt: 0.5,
                      color: "text.secondary",
                      fontSize: "0.88rem",
                      lineHeight: 1.55,
                    }}
                  >
                    {p.text}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Factory photos + equipment */}
        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            display: "grid",
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.6fr) minmax(0, 1fr)",
            },
            alignItems: "stretch",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gap: 1.5,
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
              },
            }}
          >
            {FACTORY_PHOTOS.map((src) => (
              <Box
                key={src}
                sx={{
                  position: "relative",
                  aspectRatio: "4 / 3",
                  borderRadius: "6px",
                  overflow: "hidden",
                  bgcolor: GREY_BG,
                  "& img": { transition: "transform 0.5s ease" },
                  "&:hover img": { transform: "scale(1.06)" },
                }}
              >
                <Image src={src} alt="Machining and finishing equipment in the HIFLUX factory" fill sizes="(max-width: 600px) 50vw, 20vw" style={{ objectFit: "cover" }} />
              </Box>
            ))}
          </Box>
          <Box
            sx={{
              ...CARD,
              p: { xs: 2.5, md: 3.5 },
              bgcolor: "#fff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography sx={{ fontWeight: 800, fontSize: "1.2rem" }}>In The Factory</Typography>
            <Typography
              sx={{
                mt: 0.75,
                color: "text.secondary",
                fontSize: "0.92rem",
                lineHeight: 1.6,
              }}
            >
              Equipment HIFLUX lists for its Daejeon plant.
            </Typography>
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                m: 0,
                mt: 2,
                p: 0,
                flex: 1,
                display: "grid",
                columnGap: 3,
                gridAutoRows: { lg: "1fr" },
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
              }}
            >
              {EQUIPMENT.map((e) => (
                <Box
                  component="li"
                  key={e}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    py: 1.1,
                    borderBottom: `1px solid ${LINE}`,
                    fontSize: "0.92rem",
                    color: "text.primary",
                  }}
                >
                  <PrecisionManufacturingOutlinedIcon aria-hidden sx={{ fontSize: 18, color: BLUE, opacity: 0.8 }} />
                  {e}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Wide>
    </Box>
  );
}
