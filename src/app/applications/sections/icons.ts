// The icon shown for each application, by its slug (see ../data.ts).
import LocalGasStationOutlinedIcon from "@mui/icons-material/LocalGasStationOutlined";
import OilBarrelOutlinedIcon from "@mui/icons-material/OilBarrelOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";

export const ICONS: Record<string, typeof ScienceOutlinedIcon> = {
  "hydrogen-refuelling": LocalGasStationOutlinedIcon,
  "wellhead-pressure-control": OilBarrelOutlinedIcon,
  "research-and-testing": ScienceOutlinedIcon,
  "chemical-processing": FactoryOutlinedIcon,
  "power-generation": BoltOutlinedIcon,
};
