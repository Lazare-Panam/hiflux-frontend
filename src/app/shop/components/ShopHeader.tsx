"use client";

/** Top of /shop: breadcrumb, "Hiflux Shop" title, the search box, and the service strip under it. */
import { Box, Typography, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import { BLUE } from "@/theme/brand";
import { LINE } from "./shopData";

const SERVICE = [
  { Icon: SellOutlinedIcon, text: "Prices online for standard items" },
  { Icon: RequestQuoteOutlinedIcon, text: "Quotes for projects and volumes" },
  { Icon: VerifiedOutlinedIcon, text: "Certificates available on request" },
  { Icon: SupportAgentOutlinedIcon, text: "UK technical support" },
];

type Props = {
  /** Number of parts in the whole shop (shown in the search placeholder). */
  total: number;
  query: string;
  onQueryChange: (q: string) => void;
};

export default function ShopHeader({ total, query, onQueryChange }: Props) {
  return (
    <Box sx={{ bgcolor: "#fff", borderBottom: `1px solid ${LINE}` }}>
      <Box sx={{ maxWidth: 1320, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 2.5, md: 3 } }}>
        <PageBreadcrumbs tone="dark" items={[{ label: "Shop" }]} />
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, justifyContent: "space-between", gap: 2 }}>
          <Box>
            <Typography component="h1" sx={{ fontWeight: 800, fontSize: { xs: "1.6rem", md: "2rem" }, letterSpacing: "-0.01em", lineHeight: 1.15 }}>
              Hiflux Shop
            </Typography>
            <Typography sx={{ mt: 0.5, color: "text.secondary", fontSize: "0.95rem" }}>
              High pressure valves, fittings and accessories, engineered to spec. Order online or request a quote.
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, px: 1.5, height: 46, width: { xs: "100%", md: 420 }, border: `1.5px solid ${LINE}`, borderRadius: "10px", bgcolor: "#fff", "&:focus-within": { borderColor: BLUE } }}>
            <SearchIcon sx={{ color: "text.secondary" }} />
            <InputBase value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder={`Search ${total.toLocaleString("en-GB")} parts by part number or product…`} inputProps={{ "aria-label": "Search the shop" }} sx={{ flex: 1, fontSize: "0.95rem" }} />
          </Box>
        </Box>
      </Box>
      {/* Service strip */}
      <Box sx={{ borderTop: `1px solid ${LINE}`, bgcolor: "#fbfcfe" }}>
        <Box sx={{ maxWidth: 1320, mx: "auto", px: { xs: 2, md: 3 }, py: 1.1, display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, auto)" }, justifyContent: { md: "space-between" }, gap: 1 }}>
          {SERVICE.map(({ Icon, text }) => (
            <Box key={text} sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary" }}>
              <Icon sx={{ fontSize: 17, color: BLUE }} />
              <Typography sx={{ fontSize: { xs: "0.74rem", md: "0.82rem" }, fontWeight: 600 }}>{text}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
