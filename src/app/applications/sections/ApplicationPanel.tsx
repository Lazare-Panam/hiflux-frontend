/**
 * The white panel that overlaps each application photo: icon and "01 / 05",
 * the application name, a short intro and three key facts.
 */
import { Box, Typography } from "@mui/material";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import { BLUE, PANEL_BLUE, RADIUS } from "@/app/Common/ui";
import { APPLICATIONS, type Application } from "../data";
import { APP_VISUALS } from "../visuals";
import { EYEBROW } from "./styles";
import { ICONS } from "./icons";

type Props = {
  app: Application;
  /** Position on the page (0 = first). */
  i: number;
  /** Odd blocks put the panel on the left instead of the right. */
  flip: boolean;
};

export default function ApplicationPanel({ app, i, flip }: Props) {
  const Icon = ICONS[app.slug] ?? ScienceOutlinedIcon;
  const v = APP_VISUALS[app.slug];
  return (
    <Box
      sx={{
        position: { xs: "relative", md: "absolute" },
        top: { md: "50%" },
        transform: { md: "translateY(-50%)" },
        [flip ? "left" : "right"]: { md: 0 },
        width: { xs: "auto", md: "46%" },
        mx: { xs: 1.5, md: 0 },
        mt: { xs: -4, md: 0 },
        bgcolor: "#fff",
        borderTop: `4px solid ${BLUE}`,
        borderRadius: RADIUS,
        boxShadow: "0 22px 54px rgba(15,40,70,0.16)",
        p: { xs: 2.5, md: 4.5 },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Icon sx={{ fontSize: 22, color: BLUE }} />
        <Typography sx={{ ...EYEBROW, color: BLUE }}>
          {String(i + 1).padStart(2, "0")} /{" "}
          {String(APPLICATIONS.length).padStart(2, "0")}
        </Typography>
      </Box>
      <Typography
        component="h2"
        sx={{
          mt: 1,
          fontWeight: 700,
          fontSize: { xs: "1.8rem", md: "2.4rem" },
          lineHeight: 1.08,
        }}
      >
        {app.h1}
      </Typography>
      <Box aria-hidden sx={{ display: "flex", gap: 0.75, mt: 1.5 }}>
        <Box
          sx={{
            width: 44,
            height: 4,
            bgcolor: BLUE,
            borderRadius: "2px",
          }}
        />
        <Box
          sx={{
            width: 12,
            height: 4,
            bgcolor: "#9CC9EA",
            borderRadius: "2px",
          }}
        />
      </Box>
      <Typography
        sx={{
          mt: 2,
          color: "text.secondary",
          fontSize: { xs: "1rem", md: "1.04rem" },
          lineHeight: 1.75,
        }}
      >
        {app.intro[0]}
      </Typography>
      {v && (
        <Box
          sx={{
            mt: 3,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            bgcolor: PANEL_BLUE,
            borderRadius: RADIUS,
            py: 1.75,
          }}
        >
          {v.facts.map((f, n) => (
            <Box
              key={f.label}
              sx={{
                px: { xs: 1.25, md: 2 },
                borderLeft: n
                  ? "1px solid rgba(0,83,155,0.15)"
                  : "none",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1rem", md: "1.3rem" },
                  lineHeight: 1.1,
                  color: BLUE,
                }}
              >
                {f.value}
              </Typography>
              <Typography
                sx={{
                  mt: 0.4,
                  fontSize: { xs: "0.74rem", md: "0.84rem" },
                  color: "text.secondary",
                  lineHeight: 1.35,
                }}
              >
                {f.label}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
