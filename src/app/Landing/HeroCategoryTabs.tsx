'use client';

/**
 * Homepage hero: the category names as text tabs along the bottom of the
 * film, each with a line underneath; hovering fills the tab with
 * translucent Hiflux blue.
 */
import Link from 'next/link';
import { Box } from '@mui/material';
import { CATEGORIES } from '../products/data/categories';
import { HEADING_FONT } from '../Common/Navbar/constants';

const TAB_LINE = '#2E9BE6';

export default function HeroCategoryTabs() {
  return (
    <Box
      component="nav"
      aria-label="Product categories"
      sx={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: 1600,
        mx: 'auto',
        mt: { xs: 0, md: 5 },
        px: { xs: 2, md: 3 },
        // Phones: rounded chips that wrap; tablets a 4-column grid; desktop one row.
        display: { xs: 'flex', sm: 'grid' },
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: { xs: 1, sm: 0 },
        gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)', md: `repeat(${CATEGORIES.length}, 1fr)` },
        columnGap: { xs: 1.5, md: 2 },
        rowGap: { xs: 0.25, md: 2 },
      }}
    >
      {CATEGORIES.map((c, i) => (
        <Box
          key={c.href}
          component={Link}
          href={c.href}
          sx={{
            // Odd one out on the 2-column phone grid spans the full row.
            gridColumn: { xs: i === CATEGORIES.length - 1 && CATEGORIES.length % 2 === 1 ? '1 / -1' : 'auto', sm: 'auto' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            minHeight: { xs: 38, sm: 40, md: 86 },
            px: { xs: 1.75, sm: 1.5 },
            pt: { xs: 0, sm: 0.5, md: 1.5 },
            pb: { xs: 0, sm: 0.75, md: 1.75 },
            textDecoration: 'none',
            fontFamily: HEADING_FONT,
            fontWeight: 600,
            fontSize: { xs: '0.82rem', sm: '0.85rem', md: '0.95rem', xl: '1.02rem' },
            lineHeight: 1.2,
            letterSpacing: '0.01em',
            color: 'rgba(255,255,255,0.9)',
            textShadow: '0 1px 8px rgba(0,0,0,0.45)',
            // Saturated Hiflux blue so the lines read as blue on the dark film.
            bgcolor: { xs: 'rgba(255,255,255,0.1)', sm: 'transparent' },
            border: { xs: '1px solid rgba(255,255,255,0.45)', sm: 'none' },
            borderBottom: { xs: '1px solid rgba(255,255,255,0.45)', sm: `2px solid ${TAB_LINE}`, md: `4px solid ${TAB_LINE}` },
            borderRadius: { xs: '999px', sm: '4px 4px 0 0' },
            transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
            '&:hover, &:focus-visible': {
              outline: 'none',
              bgcolor: 'rgba(0,114,188,0.72)',
              borderColor: 'primary.main',
              color: '#fff',
            },
          }}
        >
          {c.label}
        </Box>
      ))}
    </Box>
  );
}
