import type { SeriesDetails as Details } from "@/app/products/data/seriesDetails";
import TechnicalAttributes from "../configurator/TechnicalAttributes";
import PartNumberGuide from "./PartNumberGuide";
import { typeImagesByCode } from "../configurator/configuratorLogic";
import DimensionsTable from "./DimensionsTable";
import InsideTheValve from "./InsideTheValve";
import type { SvgIconComponent } from "@mui/icons-material";
import StraightenIcon from "@mui/icons-material/Straighten";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import ListAltOutlinedIcon from "@mui/icons-material/ListAltOutlined";
import TagIcon from "@mui/icons-material/Tag";
import type { PanelTab } from "./DetailPanel";

type Args = {
  details: Details | undefined;
  /** Technical attribute rows from the API (label, value). */
  attributes: [string, string][];
  /** The configurator's current choices. */
  selection: Record<string, string>;
  /** Shown under the specification table ("About This Range": overview and key features). */
  about?: React.ReactNode;
  /** Picks a value in the configurator without scrolling (tabs). */
  onSelect?: (option: string, value: string) => void;
  /** Picks a whole model in the configurator and scrolls to it (dimension table rows). */
  onPickModel?: (choices: Record<string, string>) => void;
};

/**
 * The tabs of the detail panel beside the configurator, in reading order: sizes, how the valve is built, the full specification and how to read
 * a part number. Tabs without data are skipped.
 */
export function detailTabs({ details, attributes, about, selection, onSelect, onPickModel }: Args): PanelTab[] {
  const tabs: PanelTab[] = [];
  const add = (id: string, label: string, icon: SvgIconComponent, content: React.ReactNode) => tabs.push({ id, label, icon, content });
  if (details?.dimensions) add("dimensions", details.dimensions.title, StraightenIcon, <DimensionsTable dims={details.dimensions} selection={selection} onSelect={onSelect} onPickModel={onPickModel} />);
  if (details?.structure) add("inside", details.structure.title, BuildOutlinedIcon, <InsideTheValve structure={details.structure} selection={selection} onSelect={onSelect} />);
  if (attributes.length > 0) add("specification", "Specification", ListAltOutlinedIcon, <><TechnicalAttributes rows={attributes} />{about}</>);
  if (details?.partNumber) add("part-number", "Part Numbers", TagIcon, <PartNumberGuide guide={details.partNumber} images={typeImagesByCode(details.types)} />);
  return tabs;
}
