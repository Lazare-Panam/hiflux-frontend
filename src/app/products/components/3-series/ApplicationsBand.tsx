import { Box, Typography } from "@mui/material";
import { BLUE_BG } from "@/theme/brand";

/** Deep-blue band: "Where this series is used", the operating temperature and a list of uses. */
export default function ApplicationsBand({ applications, temperature }: { applications?: string[]; temperature?: string }) {
  if (!(applications?.length || temperature)) return null;
  return (
    <Box component="section" sx={{ background: BLUE_BG, color: "#fff", py: { xs: 6, md: 8 }, "& .MuiTypography-root": { textTransform: "none" } }}>
      <Box sx={{ maxWidth: "1200px", mx: "auto", px: { xs: 2, md: 3 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" }, gap: { xs: 3, md: 7 }, alignItems: "center" }}>
        <Box>
          <Typography sx={{ color: "rgba(255,255,255,0.75)", fontWeight: 800, fontSize: "0.74rem", letterSpacing: "0.16em", textTransform: "uppercase !important" }}>
            Applications
          </Typography>
          <Typography component="h2" sx={{ mt: 1, fontWeight: 800, fontSize: { xs: "1.6rem", md: "2.1rem" }, lineHeight: 1.15 }}>
            Where this series is used
          </Typography>
          {temperature && (
            <Typography sx={{ mt: 1.5, color: "rgba(255,255,255,0.8)", fontSize: "0.95rem" }}>
              Operating temperature: <Box component="span" sx={{ color: "#fff", fontWeight: 700 }}>{temperature}</Box>
            </Typography>
          )}
        </Box>
        {applications && applications.length > 0 && (
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.25, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
            {applications.map((app) => (
              <Box key={app} component="li" sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, py: 1.5, borderRadius: "12px", bgcolor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.16)", fontWeight: 600, fontSize: "0.95rem" }}>
                <Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#7cc4f2", flexShrink: 0 }} />
                {app}
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
