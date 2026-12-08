"use client";

/**
 * The one FAQ design used across the site: a grey band with a title, then a
 * white box of questions. Each question has an icon; clicking it opens its
 * answer (only one open at a time, the first starts open).
 *
 * Used by the Home, About, Products, category and Applications pages. Each of
 * those files only holds its own questions and passes them in:
 *
 *   <FaqSection title="Hiflux UK FAQ" items={ITEMS} />
 *
 * Change the look here and every FAQ on the site changes with it.
 */
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import type { SvgIconComponent } from "@mui/icons-material";
import { CONTENT_MAX, GREY_BG, LINE, SectionTitle, sectionFont } from "./ui";

/** One question: the text, its icon, and the answer (text or JSX with links). */
export type FaqItem = { q: string; Icon: SvgIconComponent; a: React.ReactNode };

export function FaqSection({ title, items, bg = GREY_BG }: { title: React.ReactNode; items: FaqItem[]; bg?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const FAQS = items;

  return (
    <Box component="section" sx={{ ...sectionFont, bgcolor: bg, py: { xs: 7, md: 10 } }}>
      <SectionTitle>{title}</SectionTitle>

      <Box sx={{ maxWidth: CONTENT_MAX, mx: "auto", px: { xs: 2, md: 4 } }}>
        <Box sx={{ bgcolor: "#fff", border: `1px solid ${LINE}` }}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <Box key={f.q} sx={{ borderTop: i === 0 ? "none" : `1px solid ${LINE}` }}>
                <Box
                  component="button"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    px: { xs: 2, md: 3 },
                    py: 1.75,
                    border: 0,
                    bgcolor: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                    fontWeight: 600,
                    fontSize: { xs: "1rem", md: "1.08rem" },
                    color: isOpen ? "primary.main" : "text.primary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <Box aria-hidden sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: "3px", bgcolor: isOpen ? "primary.main" : "#EAF3FB", color: isOpen ? "#fff" : "primary.main", display: "flex", alignItems: "center", justifyContent: "center", transition: "background-color 0.2s ease, color 0.2s ease" }}>
                    <f.Icon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box component="span" sx={{ flex: 1 }}>{f.q}</Box>
                  {isOpen ? <RemoveIcon sx={{ fontSize: 22 }} /> : <AddIcon sx={{ fontSize: 22 }} />}
                </Box>
                {isOpen && (
                  <Typography
                    id={id}
                    component="div"
                    sx={{ px: { xs: 2, md: 3 }, pl: { xs: 9, md: 10 }, pb: 2.25, color: "text.secondary", fontSize: "1rem", lineHeight: 1.6, "& a": { color: "primary.main", fontWeight: 600 } }}
                  >
                    {f.a}
                  </Typography>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
