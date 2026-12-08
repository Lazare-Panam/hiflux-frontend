/**
 * Turning a post's plain text into page content: paragraphs, bullet points
 * and inline links written as [anchor text](/path).
 */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

// Inline links in post copy use markdown syntax: [anchor text](/path).
// Internal paths render as next/link (crawlable <a href>), absolute URLs as
// plain anchors.
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Turns [text](/link) inside a line into real links. */
export function renderInline(text: string) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const [whole, label, href] = m;
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    const style = { color: '#0072BC', fontWeight: 600, textDecoration: 'underline' };
    parts.push(
      href.startsWith('/') ? (
        <Link key={start} href={href} style={style}>
          {label}
        </Link>
      ) : (
        <a key={start} href={href} style={style} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ),
    );
    last = start + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** One paragraph per line; lines starting with • become bullet points. */
export function renderBody(body: string) {
  return body.split('\n').map((line, i) => {
    if (!line.trim()) return null;
    if (line.startsWith('•')) {
      return (
        <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
          <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: 'primary.main', flexShrink: 0, mt: '10px' }} />
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '1rem' }}>
            {renderInline(line.replace('• ', ''))}
          </Typography>
        </Box>
      );
    }
    return (
      <Typography key={i} variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, fontSize: '1rem', mb: 2 }}>
        {renderInline(line)}
      </Typography>
    );
  });
}

/** "What we supply" -> "what-we-supply", used for the contents links. */
export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
