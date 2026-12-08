"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { Box, Collapse, IconButton, TableCell, TableRow } from "@mui/material";
import { alpha } from "@mui/material/styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { PRODUCT_STAGE } from "@/theme/brand";
import type { ProductVariant } from "@/api/useProductVariants";
import { useCartStore } from "@/store/useCartStore";
import { BRAND, ROW_LINE, cellSx } from "./tableStyles";
import { formatPrice, variantPrice } from "./tableLogic";
import AddButton from "./AddButton";
import QuoteButton from "./QuoteButton";
import SpecCell from "./SpecCell";
import RowDetails from "./RowDetails";

interface RowProps {
  variant: ProductVariant;
  specKeys: string[];
  showPrice: boolean;
  thumbnailImage: string;
  productName: string;
  striped: boolean;
  // When true the row stays in the DOM (so its <a href> is crawlable) but is
  // visually hidden because it belongs to another pagination page.
  hidden: boolean;
  /** Start with the details open (used when the series has a single model). */
  defaultOpen?: boolean;
}

/**
 * One model in the table: arrow to open details, photo, specs, price, button.
 * Clicking anywhere on the row opens the model's page.
 */
export default function VariantRow({ variant, specKeys, showPrice, thumbnailImage, productName, striped, hidden, defaultOpen = false }: RowProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [justAdded, setJustAdded] = useState(false);
  const router = useRouter();
  const { category: id, series: productId } = useParams<{ category: string; series: string }>();
  const addItem = useCartStore((state) => state.addItem);

  const sku = variant.specs["SKU"] ?? variant.id;
  const detailHref = `/products/${id}/${productId}/variants/${sku}`;
  const price = variantPrice(variant);

  const goToDetail = () => router.push(detailHref);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (price === null) return;
    addItem({ productId, sku, name: productName, thumbnailImage, price });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const colCount = specKeys.length + (showPrice ? 1 : 0) + 3;

  return (
    <>
      <TableRow
        onClick={goToDetail}
        sx={{
          display: hidden ? "none" : undefined,
          cursor: "pointer",
          bgcolor: open ? alpha(BRAND, 0.08) : striped ? "#fbfcfe" : "#fff",
          // Blue bar on the left edge marks the hovered/open row.
          boxShadow: open ? `inset 4px 0 0 ${BRAND}` : "none",
          transition: "background-color 0.15s ease, box-shadow 0.15s ease",
          "&:hover": { bgcolor: alpha(BRAND, 0.1), boxShadow: `inset 4px 0 0 ${BRAND}` },
          "&:active": { bgcolor: alpha(BRAND, 0.18) },
          // Hovering anywhere on the row highlights its SKU link.
          "&:hover .sku-link": { color: BRAND, textDecoration: "underline" },
        }}
      >
        <TableCell sx={{ ...cellSx, width: 48, pr: 0 }}>
          <IconButton
            size="small"
            aria-label={open ? "Hide specifications" : "Show specifications"}
            aria-expanded={open}
            onClick={(e) => {
              e.stopPropagation();
              setOpen((o) => !o);
            }}
          >
            <KeyboardArrowDownIcon
              fontSize="small"
              sx={{ transition: "transform 0.2s ease", transform: open ? "rotate(180deg)" : "none" }}
            />
          </IconButton>
        </TableCell>

        <TableCell sx={{ ...cellSx, width: 72, py: 1.25 }}>
          <Box
            sx={{
              width: 58,
              height: 58,
              background: PRODUCT_STAGE,
              border: "1px solid rgba(15,40,70,0.08)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {thumbnailImage && (
              <Image src={thumbnailImage} alt={`${productName} ${sku}`.trim()} width={46} height={46} style={{ objectFit: "contain", mixBlendMode: "multiply" }} />
            )}
          </Box>
        </TableCell>

        {specKeys.map((key, index) => (
          <SpecCell
            key={key}
            specKey={key}
            value={variant.specs[key]}
            first={index === 0}
            href={detailHref}
            label={`View ${productName} ${sku}`.trim()}
          />
        ))}

        {showPrice && (
          <TableCell sx={{ ...cellSx, fontWeight: 800, fontSize: "1.08rem", whiteSpace: "nowrap" }}>
            {price !== null ? formatPrice(price) : "—"}
          </TableCell>
        )}

        <TableCell sx={{ ...cellSx, width: 150 }} align="right" onClick={(e) => e.stopPropagation()}>
          {price !== null ? <AddButton justAdded={justAdded} onClick={handleAddToCart} /> : <QuoteButton onClick={goToDetail} />}
        </TableCell>
      </TableRow>

      <TableRow sx={{ display: hidden ? "none" : undefined }}>
        <TableCell colSpan={colCount} sx={{ p: 0, borderBottom: open ? ROW_LINE : "none" }}>
          <Collapse in={open} unmountOnExit>
            <RowDetails
              sku={sku}
              specs={variant.specs}
              price={price}
              thumbnailImage={thumbnailImage}
              action={price !== null ? <AddButton justAdded={justAdded} onClick={handleAddToCart} size="panel" /> : <QuoteButton onClick={goToDetail} />}
            />
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}
