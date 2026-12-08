import { Button, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import AddToCartButton from "./AddToCartButton";
import { BRAND } from "./styles";

type Props = {
  productId: string;
  sku: string;
  name: string;
  thumbnailImage: string;
  /** null = no online price, so only "Request quote" is offered. */
  price: number | null;
};

/** Priced models: Add to cart + Request a Quote. Unpriced: one big Request quote. */
export default function BuyButtons({ productId, sku, name, thumbnailImage, price }: Props) {
  if (price === null)
    return (
      <Button
        variant="contained"
        fullWidth
        disableElevation
        href="/contact"
        sx={{
          mt: 3,
          py: 1.5,
          bgcolor: BRAND,
          textTransform: "none",
          fontWeight: 700,
          fontSize: "0.95rem",
          borderRadius: "8px",
          "&:hover": { bgcolor: "#005a94" },
        }}
      >
        Request quote
      </Button>
    );

  return (
    <>
      <AddToCartButton productId={productId} sku={sku} name={name} thumbnailImage={thumbnailImage} price={price} />
      <Button
        variant="outlined"
        fullWidth
        href="/contact"
        sx={{
          mt: 1.5,
          py: 1.25,
          borderColor: alpha(BRAND, 0.5),
          color: BRAND,
          textTransform: "none",
          fontWeight: 700,
          borderRadius: "8px",
          "&:hover": { borderColor: BRAND, bgcolor: alpha(BRAND, 0.06) },
        }}
      >
        Request a Quote
      </Button>
      <Typography sx={{ mt: 1.25, fontSize: "0.82rem", color: "text.secondary", textAlign: "center", textTransform: "none" }}>
        Material certificates and documentation on request.
      </Typography>
    </>
  );
}
