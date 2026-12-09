import NextLink from "next/link";
import { Box, Typography } from "@mui/material";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { BLUE, whiteButtonSx } from "@/app/Common/ui";
import { EMAIL } from "@/app/contact/enquiry";
import Wide from "@/app/products/components/shared/Wide";

/**
 * Brand-blue call to action before the FAQ (same look as the homepage's blue
 * contact panel): a quote with the visitor's current choices filled in, or email.
 */
export default function QuoteBand({ quoteHref }: { quoteHref: string }) {
  return (
    <Box component="section" sx={{ background: `linear-gradient(120deg, ${BLUE} 0%, #2E8FD6 100%)`, color: "#fff", py: { xs: 5, md: 6 } }}>
      <Wide sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 3 }}>
        <Box sx={{ maxWidth: 680 }}>
          <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.6rem", md: "2rem" }, lineHeight: 1.15, color: "inherit" }}>
            Not Sure Which Model?
          </Typography>
          <Typography sx={{ mt: 1, fontSize: { xs: "0.98rem", md: "1.05rem" }, lineHeight: 1.6, color: "rgba(255,255,255,0.9)" }}>
            Send us your pressure, tube size and body type and our UK team will come back with the right HIFLUX part number and a price.
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
          <Box component={NextLink} href={quoteHref} sx={whiteButtonSx}>
            <RequestQuoteOutlinedIcon sx={{ fontSize: 18 }} />
            Request A Quote
          </Box>
          <Box component="a" href={`mailto:${EMAIL}`} sx={{ ...whiteButtonSx, bgcolor: "transparent", color: "#fff", borderColor: "rgba(255,255,255,0.85)", "&:hover": { bgcolor: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "#fff" } }}>
            <EmailOutlinedIcon sx={{ fontSize: 18 }} />
            {EMAIL}
          </Box>
        </Box>
      </Wide>
    </Box>
  );
}
