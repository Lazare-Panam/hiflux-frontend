import { Box } from "@mui/material";
import { PANEL_BLUE } from "@/app/Common/ui";
import type { SeriesDetails as Details } from "@/app/products/data/seriesDetails";
import type { SeriesCategory } from "@/api/useSeriesCatalog";
import OverviewAndFeatures from "../configurator/OverviewAndFeatures";
import TechnicalAttributes from "../configurator/TechnicalAttributes";
import PartNumberGuide from "./PartNumberGuide";
import TypeCards from "./TypeCards";
import DimensionsTable from "./DimensionsTable";
import InsideTheValve from "./InsideTheValve";
import SeriesFaq from "./SeriesFaq";
import QuoteBand from "./QuoteBand";
import SectionNav, { SECTION_OFFSET } from "./SectionNav";

type Props = {
  /** The series from the API (overview text and key features). */
  category: SeriesCategory;
  details: Details | undefined;
  /** Technical attribute rows from the API (label, value). */
  attributes: [string, string][];
  /** Enquiry form with the current choices filled in (the blue band before the FAQ). */
  quoteHref: string;
  /** The configurator's current choices. */
  selection: Record<string, string>;
  /** Picks a value in the configurator and scrolls up to it ("Configure This Type"). */
  onPick?: (option: string, value: string) => void;
  /** Picks a value in the configurator without scrolling (tabs). */
  onSelect?: (option: string, value: string) => void;
  /** Picks a whole model in the configurator and scrolls up to it (dimension table rows). */
  onPickModel?: (choices: Record<string, string>) => void;
};

type Section = { id: string; label: string; render: (bg: string) => React.ReactNode };

/**
 * Every section under the configurator, in reading order: the overview, the
 * body types, their sizes, how the valve is built, the full specification,
 * how to read a part number, then the FAQ. Sections without data are
 * skipped. A sticky menu above lists them, the bands alternate light blue
 * and white, and a brand-blue quote band sits just before the FAQ.
 */
export default function SeriesDetails({ category, details, attributes, quoteHref, selection, onPick, onSelect, onPickModel }: Props) {
  const sections: Section[] = [];
  const add = (id: string, label: string, render: Section["render"]) => sections.push({ id, label, render });
  if (category.description || category.keyFeatures?.length) add("overview", "Overview", (bg) => <OverviewAndFeatures category={category} bg={bg} />);
  if (details?.types) add("body-types", details.types.title, (bg) => <TypeCards cards={details.types!} bg={bg} onPick={onPick} />);
  if (details?.dimensions) add("dimensions", details.dimensions.title, (bg) => <DimensionsTable dims={details.dimensions!} bg={bg} selection={selection} onSelect={onSelect} onPickModel={onPickModel} />);
  if (details?.structure) add("inside", details.structure.title, (bg) => <InsideTheValve structure={details.structure!} bg={bg} selection={selection} onSelect={onSelect} />);
  if (attributes.length > 0) add("specification", "Specification", (bg) => <TechnicalAttributes rows={attributes} bg={bg} />);
  if (details?.partNumber) add("part-number", "Part Numbers", (bg) => <PartNumberGuide guide={details.partNumber!} bg={bg} />);
  if (details?.faq) add("faq", "FAQ", (bg) => <SeriesFaq faq={details.faq!} bg={bg} />);

  return (
    <>
      <SectionNav items={sections} />
      {sections.map((s, i) => (
        <Box key={s.id} id={s.id} sx={{ scrollMarginTop: SECTION_OFFSET }}>
          {s.id === "faq" && <QuoteBand quoteHref={quoteHref} />}
          {s.render(i % 2 === 0 ? PANEL_BLUE : "#fff")}
        </Box>
      ))}
    </>
  );
}
