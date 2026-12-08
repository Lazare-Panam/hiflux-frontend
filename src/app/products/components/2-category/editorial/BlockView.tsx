import { Box, Typography } from "@mui/material";
import type { EditorialBlock } from "../../../data/editorial";
import CtaBanner from "@/app/Common/CtaBanner";
import BlockIntro from "./BlockIntro";
import TableBlock from "./TableBlock";
import { InlineLink } from "./EditorialLinks";

/** Draws one editorial block, by its type: prose, bullets, table, links or cta. */
export default function BlockView({ block }: { block: EditorialBlock }) {
  switch (block.type) {
    case "prose":
      return (
        <Box>
          <BlockIntro heading={block.heading} paragraphs={block.paragraphs} />
        </Box>
      );

    case "bullets":
      return (
        <Box>
          <BlockIntro heading={block.heading} paragraphs={block.paragraphs} />
          <Box component="ul" sx={{ pl: 3, m: 0 }}>
            {block.items.map((item, i) => (
              <Typography
                key={i}
                component="li"
                sx={{ color: "text.secondary", lineHeight: 1.85, mb: 1.5 }}
              >
                {item}
              </Typography>
            ))}
          </Box>
        </Box>
      );

    case "table":
      return <TableBlock block={block} />;

    case "links":
      return (
        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {block.links.map((l) => (
            <InlineLink key={l.label} cta={l} />
          ))}
        </Box>
      );

    case "cta":
      // Same blue banner as every other page; copy and buttons unchanged.
      return <CtaBanner heading={block.heading} body={block.body} buttons={block.buttons} />;
  }
}
