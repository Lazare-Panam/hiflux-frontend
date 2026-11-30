import type { Metadata } from "next";
import { SERIES_BRIDGE } from "@/api/seriesBridge";
import { SERIES_SEO } from "./seriesSeo";

type Props = { params: Promise<{ seriesId: string }> };

// The series page is a client component, so its <head> tags come from here.
// Without this every series page inherited the site-wide title/description.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seriesId } = await params;
  const bridge = SERIES_BRIDGE[seriesId];
  if (!bridge) return { title: "Series Not Found | Hiflux UK" };

  const seo = SERIES_SEO[seriesId];
  const title = seo?.title ?? `${bridge.name} | Hiflux UK`;
  const description =
    seo?.description ??
    `${bridge.name} from Hiflux UK: configure size, pressure rating and connections, with pricing and technical datasheets.`;
  const canonical = `https://www.hiflux.uk.com/series/${seriesId}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: "website", siteName: "Hiflux UK", title, description, url: canonical },
  };
}

export default function SeriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
