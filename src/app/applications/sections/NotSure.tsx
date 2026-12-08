import Link from "next/link";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import { BLUE, CONTENT_MAX, LINE, PANEL_BLUE, outlineButtonSx, solidButtonSx } from "@/app/Common/ui";
import { CATALOGUE, CHECKLIST } from "../content";
import { EYEBROW } from "./styles";

/**
 * "Not sure what you need?": the details we need to quote (CHECKLIST in
 * ../content.ts), with buttons to contact us or download the catalogue.
 */
export function NotSure() {
  return (
    <>
      {/* Not sure: light panel with the details we need to quote */}
      <Box
        component="section"
        sx={{
          bgcolor: PANEL_BLUE,
          py: { xs: 6, md: 9 },
          borderTop: `1px solid ${LINE}`,
        }}
      >
        <Box
          sx={{
            maxWidth: CONTENT_MAX,
            mx: "auto",
            px: { xs: 2, md: 4 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
            gap: { xs: 4, md: 8 },
            alignItems: "center",
          }}
        >
          <Box>
            <Typography sx={{ ...EYEBROW, color: BLUE }}>
              Need help choosing?
            </Typography>
            <Typography
              component="h2"
              sx={{
                mt: 1,
                fontWeight: 700,
                fontSize: { xs: "1.8rem", md: "2.4rem" },
                lineHeight: 1.1,
              }}
            >
              Not sure which components your duty needs?
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                color: "text.secondary",
                fontSize: { xs: "1rem", md: "1.05rem" },
                lineHeight: 1.7,
              }}
            >
              Send us these details and we will come back with the HIFLUX part
              numbers, a price and the documentation.
            </Typography>
            <Box sx={{ mt: 3, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
              <Link href={"/contact"} style={{ textDecoration: "none" }}>
                <Box component="span" sx={solidButtonSx}>
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  Discuss your application
                </Box>
              </Link>
              <Box
                component="a"
                href={CATALOGUE}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ...outlineButtonSx, bgcolor: "#fff" }}
              >
                Download the catalogue
              </Box>
            </Box>
          </Box>
          <Box>
            <Typography sx={{ ...EYEBROW, color: "text.secondary" }}>
              What to send us
            </Typography>
            <Box component="ol" sx={{ m: 0, mt: 1.5, p: 0, listStyle: "none" }}>
              {CHECKLIST.map((t, n) => (
                <Box
                  key={t}
                  component="li"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    py: 1.4,
                    borderTop: n ? "1px solid rgba(0,83,155,0.15)" : "none",
                  }}
                >
                  <CheckCircleOutlineIcon sx={{ fontSize: 22, color: BLUE, flexShrink: 0 }} />
                  <Typography sx={{ fontSize: { xs: "1rem", md: "1.05rem" }, color: "text.primary" }}>
                    {t}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
