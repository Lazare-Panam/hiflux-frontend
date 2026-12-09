/**
 * The cutaway drawings' data shape and label-placing maths (no React), so it
 * can be tested (tests/unit/cutaway-layout.test.ts).
 */
import { STUDIO_ORDER } from "@/app/Common/studio";

/** One studio colour per part (backdrop and its list thumbnail): the site-wide studio colour rule. */
export const TONES = STUDIO_ORDER;

/** marks: [x%, y%, side] per part (same order as parts), taken from where HIFLUX's own
 *  catalogue callouts point; side 1 = label to the right, -1 = left.
 *  cols: for crowded drawings, labels line up in a left column (right edge at cols[0] %)
 *  and a right column (left edge at cols[1] %), spaced so they never overlap, with a
 *  pointer line from each label to its part, as in the HIFLUX catalogue. */
export type Cutaway = { title: string; text: string; img: string; photo?: string; href: string; parts: string[]; cta: string; ratio: number; marks: number[][]; cols?: [number, number] };

/** px between label rows in a column */
export const ROW = 30;

/** Spread label rows (px) down a column so no two are closer than ROW. */
export function spread(ys: number[], h: number): number[] {
  const out = [...ys];
  for (let k = 1; k < out.length; k++) out[k] = Math.max(out[k], out[k - 1] + ROW);
  for (let k = out.length - 1; k >= 0; k--) out[k] = Math.min(out[k], (k === out.length - 1 ? h - ROW / 2 : out[k + 1] - ROW));
  for (let k = 0; k < out.length; k++) out[k] = Math.max(out[k], k === 0 ? ROW / 2 : out[k - 1] + ROW);
  return out;
}

/** Where each label sits (y in px) when the drawing uses columns, keyed by part number. */
export function columnLayout(c: Cutaway, h: number): Record<number, number> {
  const rows: Record<number, number> = {};
  for (const side of [-1, 1]) {
    const idx = c.marks.map((m, n) => ({ n, y: (m[1] / 100) * h, s: m[2] })).filter((m) => m.s === side).sort((a, b) => a.y - b.y);
    const ys = spread(idx.map((m) => m.y), h);
    idx.forEach((m, k) => { rows[m.n] = ys[k]; });
  }
  return rows;
}
