import NextLink from "next/link";
import { Box, Breadcrumbs, Link as MuiLink, Typography } from "@mui/material";
import { MAXW } from "./styles";

/** Home › Products › <series name>, in a thin strip at the top. */
export default function Breadcrumb({ name }: { name: string }) {
  return (
    <Box sx={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
      <Box sx={{ maxWidth: MAXW, mx: "auto", px: { xs: 3, md: 6 }, py: 1.75 }}>
        <Breadcrumbs separator="›" sx={{ fontSize: "0.85rem" }}>
          <MuiLink component={NextLink} href="/" underline="hover" color="inherit">Home</MuiLink>
          <MuiLink component={NextLink} href="/products" underline="hover" color="inherit">Products</MuiLink>
          <Typography sx={{ fontSize: "0.85rem", color: "text.primary" }}>{name}</Typography>
        </Breadcrumbs>
      </Box>
    </Box>
  );
}
