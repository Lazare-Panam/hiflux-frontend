"use client";

import type { SvgIconComponent } from "@mui/icons-material";
import { withUnits } from "../../shared/withUnits";
import AltRouteOutlinedIcon from "@mui/icons-material/AltRouteOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ViewInArOutlinedIcon from "@mui/icons-material/ViewInArOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { FaqSection } from "@/app/Common/FaqSection";
import type { FaqIcon, SeriesFaq as Faq } from "@/app/products/data/seriesDetails";

const ICONS: Record<FaqIcon, SvgIconComponent> = {
  body: AltRouteOutlinedIcon,
  connection: LinkOutlinedIcon,
  material: ScienceOutlinedIcon,
  mount: ViewInArOutlinedIcon,
  quote: RequestQuoteOutlinedIcon,
  certificate: DescriptionOutlinedIcon,
  help: SupportAgentOutlinedIcon,
};

/** The family's FAQ in the site-wide FAQ design (same as the category pages). */
export default function SeriesFaq({ faq, bg }: { faq: Faq; bg: string }) {
  return <FaqSection title={faq.title} bg={bg} items={faq.items.map((f) => ({ q: f.q, a: withUnits(f.a), Icon: ICONS[f.icon] }))} />;
}
