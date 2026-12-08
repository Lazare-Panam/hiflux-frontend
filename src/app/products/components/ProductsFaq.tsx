"use client";

import Link from "next/link";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ManageSearchOutlinedIcon from "@mui/icons-material/ManageSearchOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import { FaqSection, type FaqItem } from "@/app/Common/FaqSection";

// Products page FAQ, in the same design as the homepage FAQ.
const ITEMS: FaqItem[] = [
  {
    q: "Are the prices on the website final?",
    Icon: RequestQuoteOutlinedIcon,
    a: "Standard items are priced online in GBP. Larger quantities, projects and specials are quoted, and lead times are confirmed with your quote.",
  },
  {
    q: "Can I order online or do I need a quote?",
    Icon: ShoppingCartOutlinedIcon,
    a: (
      <>
        Both work. Add priced models to the cart in the <Link href="/shop">shop</Link>, or send a{" "}
        <Link href="/contact">request for quote</Link> with part numbers, quantities or a bill of materials.
      </>
    ),
  },
  {
    q: "Do the parts come with certificates?",
    Icon: DescriptionOutlinedIcon,
    a: "Manufacturer material certificates, traceable to the batch, are available on request. Tell us which documents you need when you order.",
  },
  {
    q: "What if I can't find the part number I need?",
    Icon: ManageSearchOutlinedIcon,
    a: (
      <>
        Use the <Link href="/product-index">product index</Link> to search every model, or send us the pressure, tube size
        and connection and we will find the matching HIFLUX part.
      </>
    ),
  },
  {
    q: "Are other materials available?",
    Icon: ScienceOutlinedIcon,
    a: "316 stainless steel is standard. Hastelloy, Inconel 600/625/825, Nickel 200 and titanium are available on request for many series.",
  },
];

export default function ProductsFaq() {
  return <FaqSection title="Buying HIFLUX parts from Hiflux UK" items={ITEMS} />;
}
