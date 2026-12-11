import { Fragment } from "react";

/**
 * Text with each "6.2 mm" (or "5 kgf/cm²") kept lowercase inside the site-wide capitalisation
 * (theme/ThemeRegistry.tsx), so prose reads "Orifice Is 6.2 mm" rather than
 * "6.2 Mm". For whole values, use unitCaps instead.
 */
export function withUnits(text: string): React.ReactNode {
  const parts = text.split(/(\d+(?:\.\d+)?\s?(?:mm\b|kgf\/cm²))/);
  if (parts.length === 1) return text;
  return parts.map((p, i) => (i % 2 ? <span key={i} className="no-caps">{p}</span> : <Fragment key={i}>{p}</Fragment>));
}
