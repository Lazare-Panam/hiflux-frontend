/**
 * The extra menu data that comes from our own API route /api/menu-pressures
 * (photo, highest pressure, the "By Pressure / By Size" rows and a featured
 * model for every product type), plus small helpers for showing it.
 */
import { useQuery } from "@tanstack/react-query";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import type { NavSubItem } from "../navData";

/** One "By ..." row, e.g. By Pressure → "10,000 – 150,000 psi". */
export type MenuGroup = { name: string; href: string; summary: string; links: NavSubItem[] };

/** Everything the API knows about one product type (keyed by its page link). */
export type MenuEntry = {
  image: string | null;
  models: number;
  maxPsi: number | null;
  groups: MenuGroup[];
  featured: { partNo: string; href: string; specs: string[] } | null;
};

/**
 * Loads the data once and keeps it for an hour (React Query remembers it, so
 * hovering other tabs doesn't fetch again).
 */
export function useMenuEntries() {
  return useQuery<Record<string, MenuEntry>>({
    queryKey: ["menu-shop-by"],
    queryFn: () => fetch("/api/menu-pressures").then((r): Promise<Record<string, MenuEntry>> => r.json()),
    staleTime: 60 * 60 * 1000,
  });
}

/** "Pressure Rating" → "By Pressure". */
export const groupTitle = (name: string) => `By ${name.replace(/ Rating$/, "")}`;

/** Which icon each row gets: a gauge for pressure, a ruler for size, else a box. */
const GROUP_ICON: [RegExp, typeof SpeedOutlinedIcon][] = [
  [/pressure/i, SpeedOutlinedIcon],
  [/size|length/i, StraightenOutlinedIcon],
  [/./, CategoryOutlinedIcon],
];
export const iconFor = (name: string) => GROUP_ICON.find(([re]) => re.test(name))![1];
