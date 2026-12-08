"use client";

/**
 * The plain panel (columns of links) for menus without the "shop by"
 * layout, e.g. Applications and Regulators:
 * By Type | (By Pressure) | By Application | Guides.
 */
import { Box } from "@mui/material";
import type { MegaMenuColumn } from "../navData";
import { contentFade } from "./styles";
import LinkColumn from "./LinkColumn";
import TypeGroupsColumn from "./TypeGroupsColumn";

type Props = {
  column: MegaMenuColumn;
  /** True inside the tabbed Products menu, where the first heading is "By Type". */
  tabbed: boolean;
  onNavigate?: () => void;
};

export default function SimplePanel({ column, tabbed, onNavigate }: Props) {
  // Do any types have sub-types? Then show them indented under each type.
  const grouped = column.items.some((it) => it.subItems?.length);
  const withPressure = !!column.pressures?.length;

  return (
    <Box
      sx={{
        px: 5,
        py: 4,
        display: "grid",
        gridTemplateColumns: withPressure ? "1.3fr 0.8fr 1fr 1.1fr" : "repeat(3, 1fr)",
        columnGap: withPressure ? 5 : 6,
        animation: `${contentFade} 0.15s ease-out`,
      }}
    >
      {grouped ? (
        <TypeGroupsColumn items={column.items} onNavigate={onNavigate} />
      ) : (
        <LinkColumn heading={tabbed ? "By Type" : column.heading} links={column.items} onNavigate={onNavigate} />
      )}
      {withPressure && <LinkColumn heading="By Pressure" links={column.pressures!} onNavigate={onNavigate} />}
      {!!column.applications?.length && (
        <LinkColumn heading="By Application" links={column.applications} onNavigate={onNavigate} />
      )}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {(column.resources ?? []).map((group) => (
          <LinkColumn key={group.heading} heading={group.heading} links={group.links} onNavigate={onNavigate} />
        ))}
      </Box>
    </Box>
  );
}
