/**
 * Our own written content on category pages (data in products/data/editorial.ts).
 * Each block type is drawn by ./editorial/BlockView.tsx.
 */
import { Box, Divider, Typography } from "@mui/material";
import type { CategoryEditorial, EditorialBlock } from "../../../data/editorial";
import BlockView from "./BlockView";
import { ButtonRow } from "./EditorialLinks";

// Above-the-grid intro: short lead paragraph(s) + primary CTAs.
// (Not used by any page at the moment; kept because editorial.ts has "above" data.)
export function EditorialIntro({ above }: { above: NonNullable<CategoryEditorial["above"]> }) {
  return (
    <Box sx={{ mb: 8 }}>
      {above.paragraphs.map((p, i) => (
        <Typography
          key={i}
          sx={{
            color: "text.secondary",
            fontSize: { xs: 16, md: 18 },
            lineHeight: 1.85,
            maxWidth: 760,
            mb: 3,
          }}
        >
          {p}
        </Typography>
      ))}
      <ButtonRow ctas={above.ctas} />
    </Box>
  );
}

// Below-the-grid reference sections, divider-separated.
export function EditorialBlocks({ blocks }: { blocks: EditorialBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <Box key={i}>
          <BlockView block={block} />
          {i !== blocks.length - 1 && block.type !== "links" && (
            <Divider sx={{ my: { xs: 6, md: 8 } }} />
          )}
          {block.type === "links" && <Box sx={{ mb: { xs: 6, md: 8 } }} />}
        </Box>
      ))}
    </>
  );
}
