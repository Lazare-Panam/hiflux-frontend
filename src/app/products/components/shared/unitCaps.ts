/**
 * Class that stops the site-wide capitalisation (theme/ThemeRegistry.tsx) for
 * values with a unit like "mm", which would otherwise read "4.8 Mm".
 */
export const unitCaps = (text: string | undefined) => (text && /\bmm\b/.test(text) ? "no-caps" : undefined);
