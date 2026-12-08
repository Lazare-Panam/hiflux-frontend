"use client";

import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import ConstructionOutlinedIcon from "@mui/icons-material/ConstructionOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import { FaqSection, type FaqItem } from "@/app/Common/FaqSection";

// Applications page FAQ, in the same design as the homepage FAQ.
const ICONS = [LocalGasStationOutlinedIcon, ConstructionOutlinedIcon, ScienceOutlinedIcon, DescriptionOutlinedIcon, RequestQuoteOutlinedIcon];

export default function ApplicationsFaq({ items }: { items: { q: string; a: string }[] }) {
  const faqs: FaqItem[] = items.map((f, i) => ({ ...f, Icon: ICONS[i % ICONS.length] }));
  return <FaqSection title="What engineers ask before specifying" items={faqs} />;
}
