import Link from "next/link";
import { Typography } from "@mui/material";

/** Fittings and tubing only: link to the cone-and-thread guide and back to the category. */
export default function GuideLinks({ catalogId, category }: { catalogId: string; category: string }) {
  return (
    <Typography sx={{ fontSize: "0.9rem", color: "text.secondary", textTransform: "none" }}>
      New to cone and thread?{" "}
      <Link href="/news/high-pressure-cone-and-thread-fittings-guide" style={{ color: "#0072BC", fontWeight: 600 }}>
        Read the cone and thread fittings guide
      </Link>
      {" · "}
      <Link href={`/products/${catalogId}`} style={{ color: "#0072BC", fontWeight: 600 }}>
        All {category.toLowerCase()}
      </Link>
    </Typography>
  );
}
